const express = require('express');
const {
  register,
  login,
  getMe,
  updateProfile,
  adminRegister,
  adminLogin,
} = require('../controllers/auth.controller');
const protect = require('../middleware/auth.middleware');

const router = express.Router();

// User routes
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);

// Admin routes
router.post('/admin/register', adminRegister);
router.post('/admin/login', adminLogin);

module.exports = router;