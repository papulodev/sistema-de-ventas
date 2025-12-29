import { supabase } from "../supabase";

export async function showUsers(params) {
  const { data } = await supabase.from('users').select().eq('id_auth', params.id_auth).maybeSingle();

  return data;
}

export async function insertUsers(params) {
  await supabase.from('users').insert(params);
}