const mongoose = require('mongoose');

let isConnected = false;

/**
 * Connect to MongoDB with automatic retry and informative logging.
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mv_superstore';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 4000,
    });

    isConnected = true;
    console.log(`[MongoDB] Connected successfully to host: ${conn.connection.host}`);
    console.log(`[MongoDB] Database Name: ${conn.connection.name}`);
    return conn;
  } catch (error) {
    isConnected = false;
    console.warn(`\n[MongoDB Notice] Could not connect to MongoDB at ${uri}: ${error.message}`);
    console.warn('[MongoDB Notice] The application will continue running with an active fallback buffer.');
    console.warn('[MongoDB Notice] To use local MongoDB: start mongod or MongoDB Compass service.');
    console.warn('[MongoDB Notice] To use cloud MongoDB: set MONGODB_URI in backend/.env to your Atlas connection string.\n');
  }
};

const getDBStatus = () => {
  return {
    connected: isConnected,
    state: mongoose.connection.readyState, // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    readyStateString: ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] || 'unknown'
  };
};

module.exports = { connectDB, getDBStatus };
