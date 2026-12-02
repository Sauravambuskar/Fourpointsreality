import { redirect } from "next/navigation";
import { getAdminAccess } from "@/lib/admin";
import { AdminDashboard } from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { supabase, isAdmin } = await getAdminAccess();
  if (!isAdmin) redirect("/admin/login");

  const [{ data: leads, error: leadsError }, { data: visits, error: visitsError }] = await Promise.all([
    supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(2000),
    supabase.from("page_visits").select("*").order("created_at", { ascending: false }).limit(1000),
  ]);

  if (leadsError || visitsError) {
    throw new Error(leadsError?.message || visitsError?.message || "Dashboard data could not be loaded.");
  }

  return <AdminDashboard initialLeads={leads || []} initialVisits={visits || []} />;
}
