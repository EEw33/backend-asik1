const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// Without this handler the server crashes when the database closes an idle connection.
pool.on('error', (err) => console.error('Database connection lost:', err.message));

async function initDb() {
  const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(schemaSql);
}

module.exports = { pool, initDb };