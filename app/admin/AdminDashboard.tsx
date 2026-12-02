"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Lead = {
  id: string; created_at: string; name: string; email: string; phone: string;
  project: string | null; status: string; notes: string | null; source: string;
  message: string | null; utm_source: string | null; utm_medium: string | null;
  utm_campaign: string | null; landing_page: string | null;
};
type Visit = {
  id: string; created_at: string; country: string | null; region: string | null;
  city: string | null; landing_page: string | null; referrer: string | null;
  utm_source: string | null; utm_medium: string | null; utm_campaign: string | null;
};
type Tab = "leads" | "visits" | "utm";
const statuses = ["new", "contacted", "qualified", "won", "lost"] as const;

function csv(rows: Record<string, unknown>[], filename: string) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const escape = (value: unknown) => {
    const text = value == null ? "" : String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const output = [keys.join(","), ...rows.map((row) => keys.map((key) => escape(row[key])).join(","))].join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([output], { type: "text/csv;charset=utf-8" }));
  link.download = `${filename}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function AdminDashboard({ initialLeads, initialVisits }: { initialLeads: Lead[]; initialVisits: Visit[] }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("leads");
  const [leads, setLeads] = useState(initialLeads);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [editing, setEditing] = useState<Lead | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => leads.filter((lead) => {
    if (status !== "all" && lead.status !== status) return false;
    const needle = query.trim().toLowerCase();
    return !needle || [lead.name, lead.email, lead.phone, lead.project, lead.message, lead.notes]
      .some((value) => value?.toLowerCase().includes(needle));
  }), [leads, query, status]);

  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    initialVisits.forEach((visit) => counts.set(visit.country || "Unknown", (counts.get(visit.country || "Unknown") || 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [initialVisits]);

  const request = async (method: "PATCH" | "DELETE", ids: string[], patch?: Partial<Lead>) => {
    setBusy(true); setNotice("");
    const response = await fetch("/api/admin/leads", {
      method, headers: { "content-type": "application/json" },
      body: JSON.stringify(method === "PATCH" ? { ids, patch } : { ids }),
    });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) { setNotice(result.error || "Action failed."); return false; }
    if (method === "DELETE") setLeads((current) => current.filter((lead) => !ids.includes(lead.id)));
    else setLeads((current) => current.map((lead) => ids.includes(lead.id) ? { ...lead, ...patch } : lead));
    setSelected([]); setEditing(null); setNotice("Saved.");
    return true;
  };

  const signOut = async () => {
    await createClient().auth.signOut();
    router.replace("/admin/login"); router.refresh();
  };

  return (
    <main className="admin-shell">
      <header className="admin-topbar"><div><span>FourPoints × BNW</span><h1>Lead desk</h1></div><div><a href="/cms">CMS</a><a href="/" target="_blank">View website ↗</a><button onClick={signOut}>Sign out</button></div></header>
      <section className="admin-metrics">
        <article><span>Total enquiries</span><strong>{leads.length}</strong><small>Across FourPoints and BNW</small></article>
        <article><span>New leads</span><strong>{leads.filter((lead) => lead.status === "new").length}</strong><small>Awaiting first contact</small></article>
        <article><span>Qualified</span><strong>{leads.filter((lead) => lead.status === "qualified").length}</strong><small>Active opportunities</small></article>
        <article><span>Tracked visits</span><strong>{initialVisits.length}</strong><small>Latest 1,000 sessions</small></article>
      </section>
      <nav className="admin-tabs">{([['leads','Leads'],['visits','Visits'],['utm','UTM builder']] as [Tab,string][]).map(([id,label]) => <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>{label}</button>)}</nav>
      {notice && <p className="admin-notice">{notice}</p>}

      {tab === "leads" && <section className="admin-workspace">
        <div className="admin-controls"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email, phone, project…" /><select value={status} onChange={(e) => setStatus(e.target.value)}><option value="all">All statuses</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select><span />
          {selected.length > 0 && <><select defaultValue="" onChange={(e) => e.target.value && request("PATCH", selected, { status: e.target.value })}><option value="" disabled>Set status</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select><button className="danger" disabled={busy} onClick={() => confirm(`Delete ${selected.length} leads?`) && request("DELETE", selected)}>Delete</button></>}
          <button onClick={() => csv(filtered as unknown as Record<string, unknown>[], "fourpoints-leads")}>Export CSV</button>
        </div>
        <div className="admin-table-wrap"><table><thead><tr><th><input type="checkbox" checked={filtered.length > 0 && filtered.every((lead) => selected.includes(lead.id))} onChange={(e) => setSelected(e.target.checked ? filtered.map((lead) => lead.id) : [])} /></th><th>Created</th><th>Lead</th><th>Phone</th><th>Project</th><th>Status</th><th>Source</th><th>Campaign</th><th /></tr></thead><tbody>
          {filtered.map((lead) => <tr key={lead.id}><td><input type="checkbox" checked={selected.includes(lead.id)} onChange={() => setSelected((current) => current.includes(lead.id) ? current.filter((id) => id !== lead.id) : [...current, lead.id])} /></td><td>{new Date(lead.created_at).toLocaleString("en-IN")}</td><td><strong>{lead.name}</strong><small>{lead.email}</small></td><td>{lead.phone}</td><td>{lead.project || "General enquiry"}</td><td><span className={`status status-${lead.status}`}>{lead.status}</span></td><td>{lead.source}</td><td>{lead.utm_campaign || lead.utm_source || "—"}</td><td><button onClick={() => setEditing(lead)}>Edit</button></td></tr>)}
          {!filtered.length && <tr><td colSpan={9} className="empty">No matching leads.</td></tr>}
        </tbody></table></div>
      </section>}

      {tab === "visits" && <section className="admin-workspace"><div className="admin-visit-summary"><div><h2>Top countries</h2>{countries.map(([country, count]) => <p key={country}><span>{country}</span><strong>{count}</strong></p>)}</div><div><h2>Visitor data</h2><p className="copy">Recent landing pages, referral and campaign attribution across the merged site.</p><button onClick={() => csv(initialVisits as unknown as Record<string, unknown>[], "fourpoints-visits")}>Export CSV</button></div></div><div className="admin-table-wrap"><table><thead><tr><th>Time</th><th>Location</th><th>Landing page</th><th>Source</th><th>Campaign</th></tr></thead><tbody>{initialVisits.map((visit) => <tr key={visit.id}><td>{new Date(visit.created_at).toLocaleString("en-IN")}</td><td>{[visit.city, visit.region, visit.country].filter(Boolean).join(", ") || "Unknown"}</td><td>{visit.landing_page || "—"}</td><td>{visit.utm_source || visit.referrer || "Direct"}</td><td>{visit.utm_campaign || "—"}</td></tr>)}</tbody></table></div></section>}

      {tab === "utm" && <UtmBuilder />}
      {editing && <EditLead lead={editing} busy={busy} close={() => setEditing(null)} save={(patch) => request("PATCH", [editing.id], patch)} />}
    </main>
  );
}

function EditLead({ lead, busy, close, save }: { lead: Lead; busy: boolean; close: () => void; save: (patch: Partial<Lead>) => void }) {
  const [form, setForm] = useState({ name: lead.name, email: lead.email, phone: lead.phone, project: lead.project || "", status: lead.status, notes: lead.notes || "" });
  return <div className="admin-modal" onMouseDown={(e) => e.target === e.currentTarget && close()}><form onSubmit={(e) => { e.preventDefault(); save({ ...form, project: form.project || null, notes: form.notes || null }); }}><div><span className="admin-kicker">Lead record</span><button type="button" onClick={close}>×</button></div><h2>Edit enquiry</h2>{Object.entries(form).map(([key, value]) => key === "notes" ? <label key={key}><span>Notes</span><textarea rows={4} value={value} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label> : key === "status" ? <label key={key}><span>Status</span><select value={value} onChange={(e) => setForm({ ...form, status: e.target.value })}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label> : <label key={key}><span>{key}</span><input type={key === "email" ? "email" : "text"} required={key !== "project"} value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>)}<footer><button type="button" onClick={close}>Cancel</button><button className="primary" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button></footer></form></div>;
}

function UtmBuilder() {
  const [base, setBase] = useState("https://fourpoints-reality.vercel.app/");
  const [source, setSource] = useState(""); const [medium, setMedium] = useState(""); const [campaign, setCampaign] = useState("");
  let result = base;
  try { const url = new URL(base); if (source) url.searchParams.set("utm_source", source); if (medium) url.searchParams.set("utm_medium", medium); if (campaign) url.searchParams.set("utm_campaign", campaign); result = url.toString(); } catch {}
  return <section className="admin-utm"><span className="admin-kicker">Campaign tool</span><h2>Build a trackable URL</h2><div><label><span>Destination URL</span><input value={base} onChange={(e) => setBase(e.target.value)} /></label><label><span>Source</span><input placeholder="instagram" value={source} onChange={(e) => setSource(e.target.value)} /></label><label><span>Medium</span><input placeholder="social" value={medium} onChange={(e) => setMedium(e.target.value)} /></label><label><span>Campaign</span><input placeholder="bnw_launch" value={campaign} onChange={(e) => setCampaign(e.target.value)} /></label></div><output>{result}</output><button onClick={() => navigator.clipboard.writeText(result)}>Copy URL</button></section>;
}
