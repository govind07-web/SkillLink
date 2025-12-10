const express = require('express');
const router = express.Router();
const ApplyJob = require('../models/ApplyJob');
const Job = require('../models/Job');

// Apply to a job
router.post('/', async (req, res) => {
  const { jobId, applicantId } = req.body;

  try {
    // Prevent duplicate application
    const existing = await ApplyJob.findOne({ jobId, applicantId });
    if (existing) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = new ApplyJob({ jobId, applicantId });
    await application.save();

    res.status(201).json({ message: 'Job application submitted', application });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to apply for job' });
  }
});

// Get all applications (admin)
router.get('/', async (req, res) => {
  try {
    const applications = await ApplyJob.find().populate('jobId applicantId');
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch applications' });
  }
});

// Get applications by applicant ID
router.get('/applicant/:id', async (req, res) => {
  try {
    const applications = await ApplyJob.find({ applicantId: req.params.id }).populate('jobId');
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch your applications' });
  }
});


module.exports = router;