// resetPassword.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config(); // loads .env

(async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Database connected');

    // Find the admin user
    const user = await User.findOne({ email: 'admin@example.com' });
    if (!user) {
      console.log('Admin user not found');
      process.exit(1);
    }

    // Reset password (pre-save hook will hash it)
    user.password = 'admin123';
    await user.save();

    console.log('Password reset complete: email=admin@example.com, password=admin123');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
