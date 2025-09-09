require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const run = async () => {
  await connectDB();
  const exists = await User.findOne({ email: 'admin@example.com' });
  if (exists) return console.log('Admin already exists');
  const admin = new User({ name: 'Admin', email: 'admin@example.com', password: 'Admin123!', role: 'admin' });
  await admin.save();
  console.log('Admin created:', admin.email);
  process.exit();
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
