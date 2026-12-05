const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

async function run() {
  if (!process.env.DATABASE_URL) {
    console.error('Missing DATABASE_URL in server/.env');
    process.exit(1);
  }
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
    await pool.query(schema);
    await pool.query(seed);
    console.log('WASHIFY PostgreSQL schema and seed applied successfully.');
  } finally {
    await pool.end();
  }
}

run().catch((err) => {
  console.error('Database initialization failed:', err);
  process.exit(1);
});
