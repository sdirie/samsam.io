import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  await pool.query(
    "INSERT INTO contact_messages (name, email, message) VALUES ($1, $2, $3)",
    [name, email, message]
  );

  return NextResponse.json({ ok: true });
}
