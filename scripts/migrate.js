'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { getPool } = require('../src/db/pool');

async function main() {
  const pool = getPool();
  if (!pool) throw new Error('DATABASE_URL is required to run migrations.');
  await pool.query(`CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`);
  const directory = path.join(__dirname, '..', 'src', 'db', 'migrations');
  const files = fs.readdirSync(directory).filter(name => name.endsWith('.sql')).sort();
  for (const filename of files) {
    const exists = await pool.query('SELECT 1 FROM schema_migrations WHERE filename = $1', [filename]);
    if (exists.rowCount) {
      console.log(`Skipping ${filename}`);
      continue;
    }
    const sql = fs.readFileSync(path.join(directory, filename), 'utf8');
    const client = await pool.connect();
    try {
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [filename]);
      console.log(`Applied ${filename}`);
    } finally {
      client.release();
    }
  }
  await pool.end();
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
