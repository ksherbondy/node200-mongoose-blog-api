const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

// UPDATED: Removed the unsupported 'useMongoClient' option
mongoose.connect('mongodb://localhost/my-blog');

const app = express();

app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.status(200).send();
});

app.use('/api/users', require('./routes/users'));
app.use('/api/blogs', require('./routes/blogs'));

module.exports = app;