import { NextResponse } from "next/server";
import { demoAlerts } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  if (!isSupabaseConfigured) return NextResponse.json(demoAlerts);
  const supabase = await createClient();
  const { data, error } = await supabase.from("alerts").select("*").order("created_at", { ascending: false }).limit(10);
  if (error) return NextResponse.json(demoAlerts);
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const payload = await request.json();
  if (!isSupabaseConfigured) return NextResponse.json({ id: crypto.randomUUID(), ...payload, created_at: new Date().toISOString() }, { status: 201 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data, error } = await supabase.from("alerts").insert({
    title: payload.title,
    message: payload.message,
    barangay: payload.barangay || null,
    severity: payload.severity,
    created_by: user?.id ?? null,
  }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data, { status: 201 });
}
