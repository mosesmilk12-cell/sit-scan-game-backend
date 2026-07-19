'use strict';

require('dotenv').config();

function numberEnv(name, fallback) {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value)) throw new Error(`${name} must be a valid number.`);
  return value;
}

function booleanEnv(name, fallback) {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(String(raw).toLowerCase());
}

const config = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: numberEnv('PORT', 3000),
  databaseUrl: process.env.DATABASE_URL || '',
  databaseSsl: booleanEnv('DATABASE_SSL', true),
  allowedOrigins: (process.env.ALLOWED_ORIGINS || '*').split(',').map(v => v.trim()).filter(Boolean),
  adminKey: process.env.ADMIN_KEY || '',
  scanStartHour: numberEnv('SCAN_START_HOUR', 6),
  scanEndHour: numberEnv('SCAN_END_HOUR', 18),
  entrySessionMinutes: numberEnv('ENTRY_SESSION_MINUTES', 10),
  weeklyScanDays: numberEnv('WEEKLY_SCAN_DAYS', 3),
  referralRewardPoints: numberEnv('REFERRAL_REWARD_POINTS', 100),
  mysteryBoxStreakDays: numberEnv('MYSTERY_BOX_STREAK_DAYS', 7),
  cashConversionEnabled: booleanEnv('CASH_CONVERSION_ENABLED', false),
  pointsPerNaira: numberEnv('POINTS_PER_NAIRA', 1),
  minimumWithdrawalPoints: numberEnv('MINIMUM_WITHDRAWAL_POINTS', 1000)
});

module.exports = { config };
