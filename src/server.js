'use strict';

const { createApp } = require('./app');
const { config } = require('./config/env');

const app = createApp();
const server = app.listen(config.port, '0.0.0.0', () => {
  console.log(`SIT Scan Game backend v0.3.0 listening on port ${config.port}`);
});

function shutdown(signal) {
  console.log(`${signal} received. Shutting down.`);
  server.close(error => {
    if (error) {
      console.error(error);
      process.exit(1);
    }
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
