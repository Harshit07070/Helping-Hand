const mongoose = require('mongoose');

const storiesSchema = mongoose.Schema({
    "name": {
        type: String,
        required: true
    },
    "location": {
        type: String,
        required: true
    },
    "description": {
        type: String,
        required: true
    }
})

const Stories = new mongoose.model('stories', storiesSchema);
module.exports = Stories