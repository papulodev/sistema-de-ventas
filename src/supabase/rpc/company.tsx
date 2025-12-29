import { Alert } from "@heroui/alert";
import { supabase } from "../supabase";

export async function insertCompany(param) {
  const { data, error } = await supabase.from("company").insert(param).select().maybeSingle();
  if (error) {
    console.log("Error inserting company:", error);
    return <Alert color={"danger"} title={`Error inserting company: ${error.message}`} />
  }

  return data;
}