import { Alert } from "@heroui/alert";
import { supabase } from "../supabase";

export async function insertCategory(param, file) {
  const { data, error } = await supabase.rpc('insertcategory', param);
  console.log("RPC insertCategory data:", data);
  if (error) {
    console.log("Error inserting category:", error);
    return <Alert color={"danger"} title={`Error inserting category: ${error.message}`} />
  }
  const img = file.size;
  if (img != undefined) {
    const new_id = data
    const urlImage = await uploadCategoryImage(new_id, file);
    await editIconCategory({ id: new_id, icon: urlImage.publicUrl });
  }

}

async function uploadCategoryImage(id_category, file) {
  const rute = "category/" + id_category;
  const { data, error } = await supabase.storage
    .from('images')
    .upload(rute, file, {
      cacheControl: '0',
      upsert: true,
    });
  if (error) {
    return <Alert color={"danger"} title={`Error inserting category: ${error.message}`} />
  }

  if (data) {
    const { data: urlImage } = await supabase.storage.from('images').getPublicUrl(rute);
    return urlImage
  }
}

async function editIconCategory(param: { id: number, icon: string }) {
  const { error } = await supabase.from('category').update(param).eq("id", param.id);
  if (error) {
    return <Alert color={"danger"} title={`Error updating category icon: ${error.message}`} />
  }
}

export async function showCategories(param) {
  const { data } = await supabase.from('category').select().eq('id_company', param.id_company).order('id', { ascending: false });
  return data;
}