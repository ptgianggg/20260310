var express = require('express');
var router = express.Router();
let Role = require('../schemas/roles');

// Create
router.post('/', async (req, res) => {
    try {
        let role = new Role(req.body);
        await role.save();
        res.status(201).send(role);
    } catch (error) {
        res.status(400).send(error);
    }
});

// Read all
router.get('/', async (req, res) => {
    try {
        let roles = await Role.find({ isDeleted: false });
        res.send(roles);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Read by ID
router.get('/:id', async (req, res) => {
    try {
        let role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).send({ message: "Role not found" });
        res.send(role);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Update
router.put('/:id', async (req, res) => {
    try {
        let role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true, runValidators: true }
        );
        if (!role) return res.status(404).send({ message: "Role not found" });
        res.send(role);
    } catch (error) {
        res.status(400).send(error);
    }
});

// Delete (Soft Delete)
router.delete('/:id', async (req, res) => {
    try {
        let role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!role) return res.status(404).send({ message: "Role not found" });
        res.send({ message: "Role deleted successfully" });
    } catch (error) {
        res.status(500).send(error);
    }
});

// Get users by role ID
router.get('/:id/users', async (req, res) => {
    try {
        let User = require('../schemas/users');
        let users = await User.find({ role: req.params.id, isDeleted: false });
        res.send(users);
    } catch (error) {
        res.status(500).send(error);
    }
});

module.exports = router;
