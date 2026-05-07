const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async (retryCount = 5) => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 30000,
      socketTimeoutMS: 45000,
    });
    console.log(`MongoDB Atlas connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    if (retryCount > 0) {
      console.log(`Retrying connection... (${retryCount} retries left)`);
      setTimeout(() => connectDB(retryCount - 1), 5000);
    } else {
      console.error('Max retries reached. Server will continue but DB-dependent features may fail.');
      // Do not process.exit(1) to keep the server alive for health checks
    }
  }
};

module.exports = connectDB;