'use strict';

const express = require('express');
const { config } = require('../config/env');

const router = express.Router();
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      scanWindow: { startHour: config.scanStartHour, endHour: config.scanEndHour },
      entrySessionMinutes: config.entrySessionMinutes,
      weeklyScanDays: config.weeklyScanDays,
      referralRewardPoints: config.referralRewardPoints,
      mysteryBoxStreakDays: config.mysteryBoxStreakDays,
      cashConversionEnabled: config.cashConversionEnabled,
      pointsPerNaira: config.pointsPerNaira,
      minimumWithdrawalPoints: config.minimumWithdrawalPoints
    }
  });
});
module.exports = { configRouter: router };
