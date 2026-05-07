const express = require('express');
const { getAnalytics } = require('../controllers/report.controller');
const protect = require('../middleware/auth.middleware');
const admin = require('../middleware/admin.middleware');

const router = express.Router();

router.get('/analytics', protect, admin, getAnalytics);

module.exports = router;
