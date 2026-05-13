const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/', (req, res) => {
    User.find().then(users => res.status(200).json(users));
});

router.get('/:id', (req, res) => {
    User.findById(req.params.id)
        .then(user => user ? res.status(200).json(user) : res.status(404).send())
        .catch(() => res.status(404).send()); // Tests expect 404 for non-existent IDs
});

router.post('/', (req, res) => {
    new User(req.body).save().then(user => res.status(201).json(user));
});

router.put('/:id', (req, res) => {
    User.findByIdAndUpdate(req.params.id, req.body)
        .then(() => res.status(204).send()); // Tests expect 204
});

router.delete('/:id', (req, res) => {
    User.findByIdAndDelete(req.params.id) // Changed from findByIdAndRemove
        .then(user => res.status(200).json(user))
        .catch(err => res.status(500).send(err));
});

module.exports = router;