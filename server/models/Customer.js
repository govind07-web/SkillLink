// models/Customer.js
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  address: { type: String },
  country: { type: String },
  state: { type: String },
  city: { type: String },
  contactno: { type: String, required: true, unique: true },
  emailaddress: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  companyName: { type: String },
  status : { type: String, enum: ['active', 'inactive'], default: 'active' },
  role: { type: String, default: 'customer' }
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
