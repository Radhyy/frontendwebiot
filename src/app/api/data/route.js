import { NextResponse } from 'next/server';
import pool, { initDb } from '@/lib/db';

initDb();

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM sensor_data ORDER BY created_at DESC LIMIT 50");
    return NextResponse.json(result.rows, { status: 200 });
  } catch (error) {
    console.error("Gagal mengambil data:", error);
    return NextResponse.json({ error: "Gagal mengambil data" }, { status: 500 });
  }
}
