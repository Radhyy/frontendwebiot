import { NextResponse } from 'next/server';
import pool, { initDb } from '@/lib/db';

// Jalankan initDb untuk memastikan tabel dibuat saat pertama kali dipanggil
initDb();

export async function POST(request) {
  try {
    const body = await request.json();
    const { temperature, humidity, soil, rain, lux } = body;

    const query = `
      INSERT INTO sensor_data (temperature, humidity, soil, rain, lux) 
      VALUES ($1, $2, $3, $4, $5) 
      RETURNING *
    `;
    const values = [temperature, humidity, soil, rain, lux];
    
    const result = await pool.query(query, values);
    
    return NextResponse.json({
      message: "Data berhasil disimpan!",
      data: result.rows[0]
    }, { status: 200 });

  } catch (error) {
    console.error("Gagal menyimpan data:", error);
    return NextResponse.json({ error: "Terjadi kesalahan pada server" }, { status: 500 });
  }
}
