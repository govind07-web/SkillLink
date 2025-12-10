const mongoose = require('mongoose');

const ApplyJobSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  applicantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  appliedAt: {
    type: Date,
    default: Date.now
  },
  status:{
    type:String,
    default:"Pending"
  }
});
ApplyJobSchema.index({ customerId: 1, jobId: 1 }, { unique: true });

module.exports = mongoose.model('ApplyJob', ApplyJobSchema);
