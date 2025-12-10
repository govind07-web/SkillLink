// models/Labour.js
const mongoose = require('mongoose');

const labourSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  address: { type: String },
  country: { type: String },
  state: { type: String },
  city: { type: String },
  contactno: { type: String, required: true, unique: true },
  emailaddress: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  exparea: { type: String }, // Skill / expertise area
  idProof: { type: String }, // Store file path or URL
  addressProof: { type: String }, // Store file path or URL
  role: { type: String, default: 'labour' }
}, { timestamps: true });

module.exports = mongoose.model('Labour', labourSchema);
