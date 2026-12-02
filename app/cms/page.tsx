import { redirect } from "next/navigation";
import { getAdminAccess } from "@/lib/admin";
import { CmsDashboard } from "./CmsDashboard";

export const dynamic = "force-dynamic";

export default async function CmsPage() {
  const { supabase, isAdmin } = await getAdminAccess();
  if (!isAdmin) redirect("/admin/login?next=/cms");

  const { data, error } = await supabase
    .from("cms_entries")
    .select("*")
    .order("kind")
    .order("sort_order")
    .order("updated_at", { ascending: false });

  return <CmsDashboard initialEntries={data || []} setupError={error?.message || ""} />;
}
