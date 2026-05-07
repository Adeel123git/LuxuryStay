const express = require('express');
const router = express.Router();
const {
    createTask,
    getTasks,
    updateTaskStatus,
    assignTask,
    deleteTask,
} = require('../controllers/housekeeping.controller');
const protect = require('../middleware/auth.middleware');
const admin = require('../middleware/admin.middleware');

router.use(protect);

router.get('/', getTasks);
router.post('/', createTask);
router.patch('/:id', updateTaskStatus);
router.patch('/:id/assign', admin, assignTask);
router.delete('/:id', admin, deleteTask);

module.exports = router;
