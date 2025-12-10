// models/Admin.js
const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  contactno: {
    type: String,
    required: true,
    unique: true,
  },
  emailaddress: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: 'admin',
  }
}, { timestamps: true });

module.exports = mongoose.model('Admin', adminSchema);
