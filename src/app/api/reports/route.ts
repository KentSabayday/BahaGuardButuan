import { NextResponse } from "next/server";
import { demoReports } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  if (!isSupabaseConfigured) return NextResponse.json(demoReports);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("flood_reports")
    .select("id, barangay, street, water_level, urgency, notes, photo_url, status, created_at, reporter_name")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json(demoReports);
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const payload = await request.json();
  if (!isSupabaseConfigured) {
    return NextResponse.json({ id: crypto.randomUUID(), ...payload, status: "new", created_at: new Date().toISOString() }, { status: 201 });
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("flood_reports")
    .insert({
      reporter_id: user?.id ?? null,
      reporter_name: user?.email ?? "Anonymous resident",
      barangay: payload.barangay,
      street: payload.street,
      water_level: payload.water_level,
      urgency: payload.urgency,
      notes: payload.notes,
      photo_url: payload.photo_url || null,
    })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data, { status: 201 });
}
