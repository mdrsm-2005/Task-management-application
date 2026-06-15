const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

(async () => {
  try {
    const uri = 'mongodb://127.0.0.1:27017/taskdb';
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    const hash = await bcrypt.hash('Password123!', 10);
    const result = await User.updateOne({ email: 'arjun12@gmail.com' }, { $set: { password: hash } });
    console.log('Password reset result:', result);
  } catch (error) {
    console.error('Error resetting password:', error);
  } finally {
    await mongoose.disconnect();
  }
})();
