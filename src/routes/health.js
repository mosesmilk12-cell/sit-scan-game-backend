'use strict';

const express = require('express');
const { checkDatabase } = require('../db/pool');
const { initializeFirebase } = require('../config/firebase');

const router = express.Router();

router.get('/', async (req, res) => {
  const database = await checkDatabase();
  const firebaseConfigured = Boolean(initializeFirebase());
  const healthy = !database.configured || database.connected;
  res.status(healthy ? 200 : 503).json({
    success: healthy,
    service: 'SIT Scan Game Backend',
    version: '0.3.0',
    status: healthy ? 'running' : 'degraded',
    database,
    firebaseConfigured,
    timestamp: new Date().toISOString()
  });
});

module.exports = { healthRouter: router };
