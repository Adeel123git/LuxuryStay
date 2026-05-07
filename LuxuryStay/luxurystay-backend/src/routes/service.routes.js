const express = require('express');
const router = express.Router();
const {
    requestService,
    getMyServiceRequests,
    getAllServiceRequests,
    updateServiceStatus,
} = require('../controllers/service.controller');
const protect = require('../middleware/auth.middleware');
const admin = require('../middleware/admin.middleware');

router.use(protect);

router.get('/my', getMyServiceRequests);
router.post('/', requestService);
router.get('/all', getAllServiceRequests);
router.patch('/:id', updateServiceStatus);

module.exports = router;
