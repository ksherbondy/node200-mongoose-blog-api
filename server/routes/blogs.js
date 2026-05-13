const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const User = require('../models/User');

router.get('/', (req, res) => {
    Blog.find().then(blogs => res.status(200).json(blogs));
});

router.get('/featured', (req, res) => {
    Blog.find({ featured: true }).then(blogs => res.status(200).json(blogs));
});

router.get('/:id', (req, res) => {
    Blog.findById(req.params.id)
        .then(blog => blog ? res.status(200).json(blog) : res.status(404).send())
        .catch(() => res.status(404).send());
});

// The test expects the user to be updated when a blog is created
router.post('/', (req, res) => {
    let dbUser = null;
    User.findById(req.body.author)
        .then(user => {
            dbUser = user;
            const newBlog = new Blog(req.body);
            newBlog.author = user._id;
            return newBlog.save();
        })
        .then(blog => {
            dbUser.blogs.push(blog);
            return dbUser.save().then(() => res.status(201).json(blog));
        });
});

router.put('/:id', (req, res) => {
    Blog.findByIdAndUpdate(req.params.id, req.body)
        .then(() => res.status(204).send());
});

router.delete('/:id', (req, res) => {
    Blog.findByIdAndDelete(req.params.id) // Changed from findByIdAndRemove
        .then(blog => res.status(200).json(blog))
        .catch(err => res.status(500).send(err));
});

module.exports = router;