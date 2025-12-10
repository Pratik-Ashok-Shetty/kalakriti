const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Artwork = require('../models/Artwork');

// --- User Routes ---

// Register
router.post('/register', async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const newUser = new User({ username, email, password, role });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Login (Mock)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password }); // In real app, hash password!
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });
        res.json({ message: 'Login successful', user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- Artwork Routes ---

// Create Artwork
router.post('/artworks', async (req, res) => {
    try {
        const artwork = new Artwork(req.body);
        await artwork.save();
        res.status(201).json(artwork);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get All Artworks
router.get('/artworks', async (req, res) => {
    try {
        const query = {};
        if (req.query.artist) {
            query.artist = req.query.artist;
        }
        const artworks = await Artwork.find(query).populate('artist', 'username');
        res.json(artworks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Artwork
router.put('/artworks/:id', async (req, res) => {
    try {
        const artwork = await Artwork.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(artwork);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete Artwork
router.delete('/artworks/:id', async (req, res) => {
    try {
        await Artwork.findByIdAndDelete(req.params.id);
        res.json({ message: 'Artwork deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
