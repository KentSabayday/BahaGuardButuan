import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  if (!isSupabaseConfigured) {
    return NextResponse.json({ message: "Demo mode: signed out locally." });
  }
  const supabase = await createClient();
  await supabase.auth.signOut();
  return NextResponse.json({ message: "Signed out." });
}
