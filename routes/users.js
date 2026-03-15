var express = require('express');
var router = express.Router();
let User = require('../schemas/users');

// Create
router.post('/', async (req, res) => {
    try {
        let user = new User(req.body);
        await user.save();
        res.status(201).send(user);
    } catch (error) {
        res.status(400).send(error);
    }
});

// Read all
router.get('/', async (req, res) => {
    try {
        let users = await User.find({ isDeleted: false }).populate('role');
        res.send(users);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Read by ID
router.get('/:id', async (req, res) => {
    try {
        let user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (!user) return res.status(404).send({ message: "User not found" });
        res.send(user);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Update
router.put('/:id', async (req, res) => {
    try {
        let user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true, runValidators: true }
        );
        if (!user) return res.status(404).send({ message: "User not found" });
        res.send(user);
    } catch (error) {
        res.status(400).send(error);
    }
});

// Delete (Soft Delete)
router.delete('/:id', async (req, res) => {
    try {
        let user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!user) return res.status(404).send({ message: "User not found" });
        res.send({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).send(error);
    }
});

// Enable status
router.post('/enable', async (req, res) => {
    try {
        const { email, username } = req.body;
        let user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: true },
            { new: true }
        );
        if (!user) return res.status(404).send({ message: "User not found or incorrect info" });
        res.send({ message: "User enabled", user });
    } catch (error) {
        res.status(500).send(error);
    }
});

// Disable status
router.post('/disable', async (req, res) => {
    try {
        const { email, username } = req.body;
        let user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: false },
            { new: true }
        );
        if (!user) return res.status(404).send({ message: "User not found or incorrect info" });
        res.send({ message: "User disabled", user });
    } catch (error) {
        res.status(500).send(error);
    }
});

module.exports = router;
