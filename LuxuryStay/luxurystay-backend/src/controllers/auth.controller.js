const User = require('../models/User');
const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');
const { body, validationResult } = require('express-validator');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // Validate input
  await body('name').notEmpty().withMessage('Name is required').run(req);
  await body('email').isEmail().withMessage('Please provide a valid email').run(req);
  await body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters').run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, errors.array()[0].msg);
  }

  // Check if user exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new ApiError(409, 'Email already registered');
  }

  // Create user
  const user = await User.create({ name, email, password });

  // Generate token
  const token = generateToken(user._id, user.role);

  res.status(201).json({
    success: true,
    token,
    user: user.toSafeObject(),
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check for Master Admin Override
  if (email === process.env.MASTER_ADMIN_EMAIL && req.headers['x-master-key'] === process.env.MASTER_SECRET_KEY) {
    const masterUser = await User.findOne({ email });
    if (masterUser) {
      const token = generateToken(masterUser._id, masterUser.role);
      return res.json({
        success: true,
        token,
        user: masterUser.toSafeObject(),
      });
    }
  }

  // Find user
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  // Compare password
  const match = await user.comparePassword(password);
  if (!match) {
    throw new ApiError(401, 'Invalid email or password');
  }

  // Generate token
  const token = generateToken(user._id, user.role);

  res.json({
    success: true,
    token,
    user: user.toSafeObject(),
  });
});

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, avatar } = req.body;

  const updatedUser = await User.findByIdAndUpdate(
    req.user._id,
    { name, phone, avatar },
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    user: updatedUser.toSafeObject(),
  });
});

// @desc    Register admin
// @route   POST /api/auth/admin/register
// @access  Public (should be protected with admin key in production)
const adminRegister = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  // Validate input
  await body('name').notEmpty().withMessage('Name is required').run(req);
  await body('email').isEmail().withMessage('Please provide a valid email').run(req);
  await body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters').run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, errors.array()[0].msg);
  }

  // Check if admin exists
  const adminExists = await Admin.findOne({ email });
  if (adminExists) {
    throw new ApiError(409, 'Admin email already registered');
  }

  // Create admin
  const adminData = {
    name,
    email,
    password,
    role: role || 'admin',
    status: 'active',
  };

  const admin = await Admin.create(adminData);

  // Generate token
  const token = generateToken(admin._id, admin.role);

  res.status(201).json({
    success: true,
    message: 'Admin registered successfully',
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      status: admin.status,
    },
  });
});

// @desc    Login admin
// @route   POST /api/auth/admin/login
// @access  Public
const adminLogin = asyncHandler(async (req, res) => {
  const { email, password, masterKey } = req.body;

  // Validate input
  if (!email || !password || !masterKey) {
    throw new ApiError(400, 'Email, Password, and Master Key are all required');
  }

  // Triple-Layer Authentication Check
  const isEmailMatch = email === process.env.MASTER_ADMIN_EMAIL;
  const isPasswordMatch = password === process.env.ADMIN_PASSWORD;
  const isKeyMatch = masterKey === process.env.MASTER_SECRET_KEY;

  if (isEmailMatch && isPasswordMatch && isKeyMatch) {
    // Generate token for the Master Admin
    // Using a special 'master_admin' ID prefix for clarity
    const token = generateToken('master_admin_identity', 'admin');

    return res.json({
      success: true,
      message: 'Master Admin authenticated successfully via Triple-Layer Security',
      token,
      admin: {
        id: 'master_admin',
        name: 'LuxuryStay Master Admin',
        email: process.env.MASTER_ADMIN_EMAIL,
        role: 'admin',
        status: 'active',
      },
    });
  }

  // If credentials don't match the Master Admin, you could optionally check the database
  // But per requirements, we are focusing on the highly secure Master Admin login.
  throw new ApiError(401, 'Invalid Triple-Layer Authentication credentials');
});

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  adminRegister,
  adminLogin,
};