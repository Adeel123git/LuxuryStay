const express = require('express');
const router = express.Router();
const {
    reportIssue,
    getRequests,
    updateMaintenanceStatus,
    deleteRequest,
} = require('../controllers/maintenance.controller');
const protect = require('../middleware/auth.middleware');
const admin = require('../middleware/admin.middleware');

router.use(protect);

router.get('/', getRequests);
router.post('/', reportIssue);
router.patch('/:id', updateMaintenanceStatus);
router.delete('/:id', admin, deleteRequest);

module.exports = router;
