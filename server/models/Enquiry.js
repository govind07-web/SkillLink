const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  message: {
    type: String,
    required: true
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'role'  // Dynamic reference to either Labour or Customer
  },
  role: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Resolved'],
    default: 'Pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Enquiry', enquirySchema);
