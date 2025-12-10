// routes/labourRoute.js
const express = require('express');
const router = express.Router();
const Labour = require('../models/Labour');
const upload = require('../middlewares/upload');

// Route: POST /api/labour/register
router.post('/register', upload.fields([
    { name: 'idProof', maxCount: 1 },
    { name: 'addressProof', maxCount: 1 }
]), async (req, res) => {
    try {
        const {
            name, gender, address, country, state, city,
            contactno, emailaddress, password, exparea
        } = req.body;

        const idProofFile = req.files['idProof']?.[0];
        const addressProofFile = req.files['addressProof']?.[0];

        if (!idProofFile || !addressProofFile) {
            return res.status(400).json({ message: 'Both ID Proof and Address Proof are required' });
        }

        // Check if already exists
        const existing = await Labour.findOne({ emailaddress });
        if (existing) return res.status(400).json({ message: 'Labour already exists' });

        const newLabour = new Labour({
            name,
            gender,
            address,
            country,
            state,
            city,
            contactno,
            emailaddress,
            password, // plain text as per your choice
            exparea,
            idProof: idProofFile.path,
            addressProof: addressProofFile.path
        });

        await newLabour.save();
        res.status(201).json({ message: 'Labour registered successfully' });
    } catch (err) {
        console.error('Labour Register Error:', err);
        res.status(500).json({ message: 'Server Error' });
    }
});


// Get all labours (jobseekers)
router.get('/all', async (req, res) => {
  try {
    const labours = await Labour.find();
    res.json(labours);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update a jobseeker
router.put('/update/:id', async (req, res) => {
  try {
    const updated = await Labour.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Delete a jobseeker
router.delete('/delete/:id', async (req, res) => {
  try {
    await Labour.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET labour by ID
router.get('/:id', async (req, res) => {
  try {
    const labour = await Labour.findById(req.params.id);
    if (!labour) return res.status(404).json({ message: 'User not found' });
    res.json(labour);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// UPDATE labour by ID
router.put('/:id', async (req, res) => {
  try {
    const updated = await Labour.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Update failed' });
  }
});


module.exports = router;
