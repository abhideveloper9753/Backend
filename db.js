const mongoose = require('mongoose');
require('dotenv').config();
// MongoDB connection URL
//const mongoURL = 'mongodb://127.0.0.1:27017/UniversityDB';
const mongoURL = process.env.DB_URL;
//const mongodburl = process.env.MONGODB_URL_LOCAL;

// Connect WITHOUT deprecated options
mongoose.connect(mongoURL)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
  })
  .catch((err) => {
    console.log('❌ MongoDB connection error:', err);
  });

module.exports = mongoose;
