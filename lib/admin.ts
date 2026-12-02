import "server-only";
import { createClient } from "@/lib/supabase/server";

export async function getAdminAccess() {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || !userId) {
    return { supabase, userId: null, isAdmin: false };
  }

  const { data: role } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();

  return { supabase, userId, isAdmin: role?.role === "admin" };
}
