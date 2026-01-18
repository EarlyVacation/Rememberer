const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
  mood: {
    type: String,
    enum: ['happy', 'sad', 'neutral', 'excited', 'anxious', 'calm'],
    default: 'neutral',
  },
});

module.exports = mongoose.model('Entry', entrySchema);
