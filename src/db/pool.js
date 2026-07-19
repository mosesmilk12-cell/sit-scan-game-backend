'use strict';

const { Pool } = require('pg');
const { config } = require('../config/env');

let pool = null;

function getPool() {
  if (!config.databaseUrl) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: config.databaseUrl,
      ssl: config.databaseSsl ? { rejectUnauthorized: false } : false,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000
    });
    pool.on('error', error => console.error('Unexpected PostgreSQL pool error:', error));
  }
  return pool;
}

async function query(text, params = []) {
  const activePool = getPool();
  if (!activePool) {
    const error = new Error('DATABASE_URL is not configured.');
    error.code = 'DATABASE_NOT_CONFIGURED';
    throw error;
  }
  return activePool.query(text, params);
}

async function checkDatabase() {
  const activePool = getPool();
  if (!activePool) return { configured: false, connected: false };
  try {
    await activePool.query('SELECT 1');
    return { configured: true, connected: true };
  } catch (error) {
    return { configured: true, connected: false, error: error.message };
  }
}

module.exports = { getPool, query, checkDatabase };
