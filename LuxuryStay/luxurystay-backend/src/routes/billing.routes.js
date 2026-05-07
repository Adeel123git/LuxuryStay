const express = require('express');
const router = express.Router();
const {
    generateInvoice,
    getAllInvoices,
    getMyInvoices,
    updateInvoiceStatus,
    deleteInvoice
} = require('../controllers/billing.controller');
const protect = require('../middleware/auth.middleware');
const admin = require('../middleware/admin.middleware');

router.use(protect);

router.get('/my', getMyInvoices);
router.post('/generate/:bookingId', admin, generateInvoice);
router.get('/all', admin, getAllInvoices);
router.patch('/:id/status', admin, updateInvoiceStatus);
router.delete('/:id', admin, deleteInvoice);

module.exports = router;
