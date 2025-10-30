import mongoose from 'mongoose';

const MONGODB_URI = 'mongodb+srv://papanns19_db_user:papan@cluster10.2o5jsy3.mongodb.net/lms-database';

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB connection successful!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();