const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// Submit an enquiry
router.post('/enquiry/enquiry/submit', async (req, res) => {
  try {
    const { message, submittedBy, role } = req.body;

    if (!message || !submittedBy || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const enquiry = new Enquiry({ message, submittedBy, role });
    await enquiry.save();

    res.status(201).json({ message: 'Enquiry submitted successfully', enquiry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

// View all enquiries by a specific user (labour or customer)
router.get('/enquiry/user/:id', async (req, res) => {
  const userId = req.params.id;
  try {
    const enquiries = await Enquiry.find({ submittedBy: userId }).sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// View single enquiry by ID
router.get('/enquiry/:id', async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return res.status(404).json({ error: 'Enquiry not found' });

    res.json(enquiry);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// Delete enquiry by ID
router.delete('/enquiry/:id', async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ error: 'Enquiry not found' });

    res.json({ message: 'Enquiry deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
