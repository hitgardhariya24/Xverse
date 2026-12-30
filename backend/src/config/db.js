const mongoose = require('mongoose');
const dns = require('node:dns');

const DEFAULT_LOCAL_MONGODB_URI = 'mongodb://127.0.0.1:27017/xverse';

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || DEFAULT_LOCAL_MONGODB_URI;

  if (process.env.NODE_ENV !== 'production' && mongoUri.startsWith('mongodb+srv://')) {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
  }

  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
};

module.exports = connectDB;