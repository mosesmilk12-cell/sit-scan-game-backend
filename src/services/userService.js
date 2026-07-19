'use strict';

const crypto = require('node:crypto');
const { query } = require('../db/pool');

function referralCode() {
  return `SIT${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

async function syncFirebaseUser(firebaseUser, input = {}) {
  const email = firebaseUser.email || input.email || '';
  const name = input.name || firebaseUser.name || email.split('@')[0] || 'Player';

  const clientResult = await query(
    `INSERT INTO users (firebase_uid, name, email, referral_code)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (firebase_uid)
     DO UPDATE SET name = EXCLUDED.name, email = EXCLUDED.email, updated_at = NOW()
     RETURNING id, firebase_uid AS "firebaseUid", name, email, referral_code AS "referralCode", role, created_at AS "createdAt"`,
    [firebaseUser.uid, name, email, referralCode()]
  );

  const user = clientResult.rows[0];
  await query('INSERT INTO wallets (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING', [user.id]);
  return user;
}

async function getProfile(firebaseUid) {
  const result = await query(
    `SELECT u.id, u.firebase_uid AS "firebaseUid", u.name, u.email,
            u.referral_code AS "referralCode", u.role,
            w.available_points AS "availablePoints", w.pending_points AS "pendingPoints",
            w.lifetime_points AS "lifetimePoints"
       FROM users u
       JOIN wallets w ON w.user_id = u.id
      WHERE u.firebase_uid = $1`,
    [firebaseUid]
  );
  return result.rows[0] || null;
}

module.exports = { syncFirebaseUser, getProfile };
