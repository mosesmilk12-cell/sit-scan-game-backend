'use strict';

const admin = require('firebase-admin');

let initialized = false;

function normalizePrivateKey(value) {
  return value ? value.replace(/\\n/g, '\n') : value;
}

function initializeFirebase() {
  if (initialized || admin.apps.length > 0) {
    initialized = true;
    return admin;
  }

  let credential;
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    if (serviceAccount.private_key) serviceAccount.private_key = normalizePrivateKey(serviceAccount.private_key);
    credential = admin.credential.cert(serviceAccount);
  } else if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
    credential = admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY)
    });
  } else {
    return null;
  }

  admin.initializeApp({ credential });
  initialized = true;
  return admin;
}

module.exports = { initializeFirebase };
