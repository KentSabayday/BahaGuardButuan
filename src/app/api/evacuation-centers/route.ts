import { NextResponse } from "next/server";
import { demoCenters } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  if (!isSupabaseConfigured) return NextResponse.json(demoCenters);
  const supabase = await createClient();
  const { data, error } = await supabase.from("evacuation_centers").select("*").order("name");
  if (error) return NextResponse.json(demoCenters);
  return NextResponse.json(data);
}
