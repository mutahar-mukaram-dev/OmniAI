import { NextResponse } from "next/server";
import { insforgeServerClient } from "@/lib/insforge-server";

export async function POST(request: Request) {
  const payload = await request.json();
  const { id, email, name, avatar_url, provider } = payload as {
    id?: string;
    email?: string;
    name?: string;
    avatar_url?: string;
    provider?: string;
  };

  if (!id || !email) {
    return NextResponse.json(
      { error: "Missing user id or email for verification." },
      { status: 400 }
    );
  }

  // Map incoming auth user to application profile row.
  // Use `profiles` table (app-facing metadata) instead of touching auth-managed `users`.
  const profile = {
    id,
    email,
    full_name: name || null,
    avatar_url: avatar_url || null,
    provider: provider || null,
  };

  const { data, error: upsertError } = await insforgeServerClient
    .database.from("profiles")
    .upsert([profile], { onConflict: "id" });

  if (upsertError) {
    // Return the full error object to aid debugging (not just string interpolation).
    return NextResponse.json({ error: upsertError, data: data ?? null }, { status: 500 });
  }

  return NextResponse.json({ status: "ok", data });
}
