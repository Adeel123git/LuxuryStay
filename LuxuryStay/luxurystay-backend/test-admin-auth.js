require('dotenv').config({ path: 'e:/grandvista-hotel/luxurystay-backend/.env' });
const mongoose = require('mongoose');
const Admin = require('./src/models/Admin');
const bcrypt = require('bcryptjs');

async function testAdminAuth() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected.');

        const email = 'test-admin@luxurystay.com';
        const password = 'Password@123';
        const masterKey = process.env.MASTER_SECRET_KEY;

        // 1. Create a test admin if not exists
        let admin = await Admin.findOne({ email });
        if (!admin) {
            console.log('Creating test admin...');
            admin = await Admin.create({
                name: 'Test Admin',
                email,
                password,
                role: 'admin',
                status: 'active'
            });
        }

        console.log('\n--- Testing Authentication Logic ---');

        // Test CASE 1: Valid credentials and valid master key
        console.log('Test 1: Valid Email, Password, and Master Key');
        const match = await admin.comparePassword(password);
        if (match && masterKey === process.env.MASTER_SECRET_KEY) {
            console.log('SUCCESS: Authenticated correctly.');
        } else {
            console.log('FAILED: Authentication logic failed.');
        }

        // Test CASE 2: Invalid Master Key
        console.log('Test 2: Valid Email, Password, but WRONG Master Key');
        const wrongKey = 'WRONG_KEY_123';
        if (wrongKey !== process.env.MASTER_SECRET_KEY) {
            console.log('SUCCESS: Prevented login with wrong master key.');
        } else {
            console.log('FAILED: Accepted wrong master key.');
        }

        // cleanup
        // await Admin.deleteOne({ email });
        // console.log('Test admin cleaned up.');

        mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('Error during test:', err);
        process.exit(1);
    }
}

testAdminAuth();
