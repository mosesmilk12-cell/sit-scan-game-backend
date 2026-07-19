'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { config } = require('./config/env');
const { healthRouter } = require('./routes/health');
const { configRouter } = require('./routes/config');
const { authRouter } = require('./routes/auth');
const { notFound, errorHandler } = require('./middleware/errorHandler');

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(cors({ origin: config.allowedOrigins.includes('*') ? true : config.allowedOrigins }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/', (req, res) => res.json({
    success: true,
    service: 'SIT Scan Game Backend',
    version: '0.3.0',
    health: '/health'
  }));
  app.use('/health', healthRouter);
  app.use('/api/config', configRouter);
  app.use('/api/auth', authRouter);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
