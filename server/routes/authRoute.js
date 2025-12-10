const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');
const Labour = require('../models/Labour');
const Admin = require('../models/Admin'); // Assuming you have an Admin model

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { username, password, userType } = req.body;

    try {
        let user;

        // Decide model based on userType
        if (userType === 'labour') {
            user = await Labour.findOne({
                $or: [{ emailaddress: username }, { contactno: username }],
            });
        } else if (userType === 'customer') {
            user = await Customer.findOne({
                $or: [{ emailaddress: username }, { contactno: username }],
            });
        } else if (userType === 'admin') {
            user = await Admin.findOne({ "email":username });
        } else {
            return res.status(400).json({ message: 'Invalid user type' });
        }

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Match plain-text passwords
        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Send response (with dummy token for now)
        res.json({
            message: 'Login successful',
            token: 'dummy-token',
            user: {
                role: userType,
                id: user._id,
                name: user.name,
            },
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
