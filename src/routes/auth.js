'use strict';

const express = require('express');
const { requireFirebaseUser } = require('../middleware/firebaseAuth');
const { syncFirebaseUser, getProfile } = require('../services/userService');
const { HttpError } = require('../utils/httpError');

const router = express.Router();

router.post('/sync', requireFirebaseUser, async (req, res, next) => {
  try {
    const user = await syncFirebaseUser(req.firebaseUser, req.body || {});
    res.status(200).json({ success: true, data: { user } });
  } catch (error) { next(error); }
});

router.get('/me', requireFirebaseUser, async (req, res, next) => {
  try {
    const profile = await getProfile(req.firebaseUser.uid);
    if (!profile) throw new HttpError(404, 'PROFILE_NOT_FOUND', 'Sync the account before requesting the profile.');
    res.json({ success: true, data: { user: profile } });
  } catch (error) { next(error); }
});

module.exports = { authRouter: router };
