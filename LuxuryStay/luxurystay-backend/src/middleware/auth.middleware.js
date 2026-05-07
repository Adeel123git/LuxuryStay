const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (req, res, next) => {
  // Master Admin Override
  const masterKey = req.headers['x-master-key'];
  const adminEmail = req.headers['x-admin-email'];

  if (masterKey && masterKey === process.env.MASTER_SECRET_KEY && adminEmail === process.env.MASTER_ADMIN_EMAIL) {
    const admin = await User.findOne({ email: process.env.MASTER_ADMIN_EMAIL });
    if (admin) {
      req.user = admin;
      return next();
    }
  }

  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new ApiError(401, 'Not authorized, no token');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check for Master Admin identity in token
    if (decoded.id === 'master_admin_identity') {
      req.user = {
        _id: 'master_admin',
        name: 'LuxuryStay Master Admin',
        email: process.env.MASTER_ADMIN_EMAIL,
        role: 'admin',
        status: 'active'
      };
      return next();
    }

    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      throw new ApiError(401, 'User not found');
    }

    next();
  } catch (error) {
    throw new ApiError(401, 'Not authorized, token failed');
  }
});

module.exports = protect;