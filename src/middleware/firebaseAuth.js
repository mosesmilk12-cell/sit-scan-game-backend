'use strict';

const { initializeFirebase } = require('../config/firebase');
const { HttpError } = require('../utils/httpError');

async function requireFirebaseUser(req, res, next) {
  try {
    const firebase = initializeFirebase();
    if (!firebase) throw new HttpError(503, 'FIREBASE_NOT_CONFIGURED', 'Firebase Admin is not configured on the server.');

    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) throw new HttpError(401, 'AUTH_REQUIRED', 'A Firebase bearer token is required.');

    req.firebaseUser = await firebase.auth().verifyIdToken(match[1], true);
    next();
  } catch (error) {
    if (error instanceof HttpError) return next(error);
    next(new HttpError(401, 'INVALID_TOKEN', 'The Firebase token is invalid or expired.'));
  }
}

module.exports = { requireFirebaseUser };
