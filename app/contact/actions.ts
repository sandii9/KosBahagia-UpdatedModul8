"use server";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

export async function kirimPesan(formData: FormData) {
  const nama = formData.get("nama");
  const email = formData.get("email");
  const subjek = formData.get("subjek");
  const pesan = formData.get("pesan");

  const { data, error } = await supabase
    .from("pesan_kontak")
    .insert([
      { 
        nama: nama as string, 
        email: email as string, 
        subjek: subjek as string, 
        pesan: pesan as string 
      }
    ]);

  if (error) {
    console.error("DEBUG_ERROR_SUPABASE:", error.message);
    return { success: false, message: error.message };
  }

  return { success: true, message: "Pesan kamu berhasil terkirim!" };
}