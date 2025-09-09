// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // mongoose.connect returns a promise
    await mongoose.connect(process.env.MONGO_URI);

    const conn = mongoose.connection;
    console.log(`MongoDB connected: ${conn.host}`);
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    process.exit(1); // Exit process with failure
  }
};

// Optional: handle disconnection gracefully
mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});

module.exports = connectDB;
