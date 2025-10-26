const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['read', 'want-to-read', 'currently-reading'],
    required: true
  },
  image: {
    type: String,
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  dateAdded: {
    type: Date,
    default: Date.now
  },
  dateCompleted: {
    type: Date
  }
});

module.exports = mongoose.model('Book', bookSchema);
