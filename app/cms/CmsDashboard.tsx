"use client";

import { useMemo, useState } from "react";

type Kind = "project" | "post" | "page";
type Status = "draft" | "published";
type Entry = {
  id: number; kind: Kind; slug: string; title: string; status: Status; sort_order: number;
  content: Record<string, unknown>; created_at: string; updated_at: string; published_at: string | null;
};

const pageFields: Record<string, Array<[string, string, boolean?]>> = {
  home: [["heroTitle", "Hero title"], ["heroIntro", "Hero introduction", true], ["approachTitle", "Approach heading"], ["approachCopy", "Approach copy", true], ["contactTitle", "Contact heading"], ["contactCopy", "Contact copy", true]],
  about: [["label", "Page label"], ["title", "Page title"], ["introduction", "Introduction", true], ["storyHeading", "Story heading"], ["storyParagraphOne", "Story paragraph one", true], ["storyParagraphTwo", "Story paragraph two", true]],
  contact: [["label", "Page label"], ["title", "Page title"], ["introduction", "Introduction", true], ["address", "Address"], ["email", "Email"], ["phone", "Phone"], ["formTitle", "Form heading"]],
};

function blank(kind: Kind): Entry {
  const content = kind === "project" ? {
    area: "", kind: "", price: "", completion: "", residences: "", partner: "BNW Developments", brand: "", tagline: "", image: "", imageFit: "cover", heroImage: "", heroPosition: "center", brochure: "", description: "", overview: "", amenities: [], residenceTypes: [], locationHighlights: [], gallery: [],
  } : { excerpt: "", image: "", tag: "", read: "5 min read", body: "" };
  return { id: 0, kind, slug: "", title: "", status: "draft", sort_order: 100, content, created_at: "", updated_at: "", published_at: null };
}

const text = (value: unknown) => typeof value === "string" ? value : "";
const lines = (value: unknown) => Array.isArray(value) ? value.join("\n") : "";
const galleryLines = (value: unknown) => Array.isArray(value) ? value.map((item) => {
  const row = item as { src?: string; alt?: string };
  return `${row.src || ""} | ${row.alt || ""}`;
}).join("\n") : "";

export function CmsDashboard({ initialEntries, setupError }: { initialEntries: Entry[]; setupError: string }) {
  const [entries, setEntries] = useState(initialEntries);
  const [tab, setTab] = useState<Kind>("project");
  const [editing, setEditing] = useState<Entry | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => entries.filter((entry) => entry.kind === tab).sort((a, b) => a.sort_order - b.sort_order), [entries, tab]);

  const save = async (entry: Entry) => {
    setBusy(true); setNotice("");
    const method = entry.id ? "PATCH" : "POST";
    const response = await fetch("/api/cms/entries", {
      method, headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...(entry.id ? { id: entry.id } : {}), kind: entry.kind, slug: entry.slug, title: entry.title, status: entry.status, sort_order: Number(entry.sort_order), content: entry.content }),
    });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) { setNotice(result.error || "Content could not be saved."); return; }
    setEntries((current) => entry.id ? current.map((item) => item.id === entry.id ? result.entry : item) : [...current, result.entry]);
    setEditing(null); setNotice(entry.status === "published" ? "Published successfully." : "Draft saved.");
  };

  const remove = async (entry: Entry) => {
    if (!confirm(`Delete “${entry.title}”? This cannot be undone.`)) return;
    setBusy(true);
    const response = await fetch("/api/cms/entries", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: entry.id, kind: entry.kind, slug: entry.slug }) });
    const result = await response.json(); setBusy(false);
    if (!response.ok) { setNotice(result.error || "Content could not be deleted."); return; }
    setEntries((current) => current.filter((item) => item.id !== entry.id)); setEditing(null); setNotice("Content deleted.");
  };

  return <main className="cms-shell">
    <header className="cms-header"><div><span>FourPoints backend</span><h1>CMS</h1><p>Manage website projects, blog stories and core page copy.</p></div><nav><a href="/" target="_blank">View website ↗</a><a href="/admin">Lead desk</a></nav></header>
    {setupError && <section className="cms-setup"><strong>CMS database setup required</strong><p>{setupError}</p><small>Apply the latest Supabase migration, then reload this page.</small></section>}
    <section className="cms-summary"><div><strong>{entries.filter((entry) => entry.status === "published").length}</strong><span>Published</span></div><div><strong>{entries.filter((entry) => entry.status === "draft").length}</strong><span>Drafts</span></div><div><strong>{entries.filter((entry) => entry.kind === "project").length}</strong><span>Projects</span></div><div><strong>{entries.filter((entry) => entry.kind === "post").length}</strong><span>Blog posts</span></div></section>
    <div className="cms-toolbar"><div className="cms-tabs">{([['project','Projects'],['post','Blog'],['page','Pages']] as [Kind,string][]).map(([kind, label]) => <button key={kind} className={tab === kind ? "active" : ""} onClick={() => setTab(kind)}>{label}</button>)}</div>{tab !== "page" && <button className="cms-add" onClick={() => setEditing(blank(tab))}>+ Add {tab === "project" ? "project" : "post"}</button>}</div>
    {notice && <p className="cms-notice">{notice}</p>}
    <section className="cms-list">{visible.map((entry) => <article key={entry.id}><div className="cms-entry-order">{String(entry.sort_order).padStart(2,"0")}</div><div><span className={`cms-status ${entry.status}`}>{entry.status}</span><h2>{entry.title}</h2><p>/{entry.kind === "post" ? "blog/" : entry.kind === "project" ? "projects/" : ""}{entry.slug}</p></div><div className="cms-entry-meta"><span>Updated</span><strong>{new Date(entry.updated_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</strong></div><button onClick={() => setEditing(entry)}>Edit</button></article>)}{!visible.length && !setupError && <div className="cms-empty"><h2>No content here yet.</h2><p>Create the first {tab === "post" ? "blog post" : tab}.</p></div>}</section>
    {editing && <Editor entry={editing} busy={busy} close={() => setEditing(null)} save={save} remove={editing.id && editing.kind !== "page" ? remove : undefined} />}
  </main>;
}

function Editor({ entry: initial, busy, close, save, remove }: { entry: Entry; busy: boolean; close: () => void; save: (entry: Entry) => void; remove?: (entry: Entry) => void }) {
  const [entry, setEntry] = useState(initial);
  const updateContent = (key: string, value: unknown) => setEntry((current) => ({ ...current, content: { ...current.content, [key]: value } }));
  const common = <div className="cms-editor-grid"><Field label="Title"><input required value={entry.title} onChange={(e) => setEntry({ ...entry, title: e.target.value })} /></Field><Field label="URL slug"><input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={entry.slug} disabled={entry.kind === "page"} onChange={(e) => setEntry({ ...entry, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"") })} /></Field><Field label="Status"><select value={entry.status} onChange={(e) => setEntry({ ...entry, status: e.target.value as Status })}><option value="draft">Draft</option><option value="published">Published</option></select></Field><Field label="Display order"><input type="number" value={entry.sort_order} onChange={(e) => setEntry({ ...entry, sort_order: Number(e.target.value) })} /></Field></div>;
  return <div className="cms-modal" onMouseDown={(e) => e.target === e.currentTarget && close()}><form onSubmit={(e) => { e.preventDefault(); save(entry); }}><header><div><span>{entry.id ? "Edit content" : "New content"}</span><h2>{entry.kind === "project" ? "Project" : entry.kind === "post" ? "Blog post" : "Page content"}</h2></div><button type="button" onClick={close} aria-label="Close">×</button></header>{common}{entry.kind === "project" && <ProjectFields content={entry.content} update={updateContent} />}{entry.kind === "post" && <PostFields content={entry.content} update={updateContent} />}{entry.kind === "page" && <PageFields slug={entry.slug} content={entry.content} update={updateContent} />}<footer>{remove && <button type="button" className="cms-delete" onClick={() => remove(entry)}>Delete</button>}<span /><button type="button" onClick={close}>Cancel</button><button className="cms-save" disabled={busy}>{busy ? "Saving…" : entry.status === "published" ? "Save & publish" : "Save draft"}</button></footer></form></div>;
}

function ProjectFields({ content, update }: { content: Record<string, unknown>; update: (key: string, value: unknown) => void }) {
  return <section className="cms-fields"><h3>Project information</h3><div className="cms-editor-grid"><TextField label="Location" name="area" content={content} update={update} /><TextField label="Property type" name="kind" content={content} update={update} /><TextField label="Starting price" name="price" content={content} update={update} /><TextField label="Completion" name="completion" content={content} update={update} /><TextField label="Residences" name="residences" content={content} update={update} /><TextField label="Partner" name="partner" content={content} update={update} /><TextField label="Brand" name="brand" content={content} update={update} /><TextField label="Tagline" name="tagline" content={content} update={update} /></div><h3>Media</h3><div className="cms-editor-grid"><TextField label="Main image path / URL" name="image" content={content} update={update} /><TextField label="Hero image path / URL" name="heroImage" content={content} update={update} /><TextField label="Hero position" name="heroPosition" content={content} update={update} /><TextField label="Brochure path / URL" name="brochure" content={content} update={update} /></div><Field label="Short description"><textarea required rows={3} value={text(content.description)} onChange={(e) => update("description",e.target.value)} /></Field><Field label="Project overview"><textarea required rows={5} value={text(content.overview)} onChange={(e) => update("overview",e.target.value)} /></Field><div className="cms-editor-grid"><Field label="Amenities — one per line"><textarea rows={8} value={lines(content.amenities)} onChange={(e) => update("amenities",e.target.value.split("\n").map((v) => v.trim()).filter(Boolean))} /></Field><Field label="Residence types — one per line"><textarea rows={8} value={lines(content.residenceTypes)} onChange={(e) => update("residenceTypes",e.target.value.split("\n").map((v) => v.trim()).filter(Boolean))} /></Field><Field label="Location highlights — one per line"><textarea rows={8} value={lines(content.locationHighlights)} onChange={(e) => update("locationHighlights",e.target.value.split("\n").map((v) => v.trim()).filter(Boolean))} /></Field><Field label="Gallery — image | alt text"><textarea rows={8} value={galleryLines(content.gallery)} onChange={(e) => update("gallery",e.target.value.split("\n").map((row) => { const [src,...alt] = row.split("|"); return { src: src.trim(), alt: alt.join("|").trim() }; }).filter((item) => item.src))} /></Field></div></section>;
}

function PostFields({ content, update }: { content: Record<string, unknown>; update: (key: string, value: unknown) => void }) {
  return <section className="cms-fields"><h3>Blog content</h3><div className="cms-editor-grid"><TextField label="Cover image path / URL" name="image" content={content} update={update} /><TextField label="Category" name="tag" content={content} update={update} /><TextField label="Reading time" name="read" content={content} update={update} /></div><Field label="Excerpt"><textarea required rows={3} value={text(content.excerpt)} onChange={(e) => update("excerpt",e.target.value)} /></Field><Field label="Article body"><textarea required rows={12} value={text(content.body)} onChange={(e) => update("body",e.target.value)} /></Field></section>;
}

function PageFields({ slug, content, update }: { slug: string; content: Record<string, unknown>; update: (key: string, value: unknown) => void }) {
  return <section className="cms-fields"><h3>{slug.charAt(0).toUpperCase()+slug.slice(1)} page copy</h3>{(pageFields[slug] || []).map(([key,label,long]) => <Field key={key} label={label}>{long ? <textarea rows={4} value={text(content[key])} onChange={(e) => update(key,e.target.value)} /> : <input value={text(content[key])} onChange={(e) => update(key,e.target.value)} />}</Field>)}</section>;
}

function TextField({ label, name, content, update }: { label: string; name: string; content: Record<string, unknown>; update: (key: string, value: unknown) => void }) { return <Field label={label}><input required={["area","kind","price","completion","residences","image","brochure"].includes(name)} value={text(content[name])} onChange={(e) => update(name,e.target.value)} /></Field>; }
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="cms-field"><span>{label}</span>{children}</label>; }
