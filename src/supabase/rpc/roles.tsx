import { supabase } from "../supabase";

export async function showRoles(params) {
  const { data } = await supabase.from("roles").select().eq("name", params.name).maybeSingle();

  return data;
}