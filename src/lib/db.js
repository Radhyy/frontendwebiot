import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Fungsi untuk memastikan tabel ada saat db diinisialisasi
export const initDb = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS sensor_data (
      id SERIAL PRIMARY KEY,
      temperature FLOAT,
      humidity FLOAT,
      soil FLOAT,
      rain VARCHAR(50),
      lux FLOAT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await pool.query(queryText);
    console.log("Tabel sensor_data siap digunakan.");
  } catch (error) {
    console.error("Gagal membuat tabel:", error);
  }
};

export default pool;
