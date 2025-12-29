import { supabase } from "../supabase";

export async function showTypeIdentification(params) {
  const { data } = await supabase.from("type_of_identification").select().eq("id_company", params.id_company);

  return data;
}