const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');

// Get all entries for a user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const entries = await Entry.find({ userId })
      .sort({ createdAt: -1 }) // Most recent first
      .limit(100);

    res.json(entries);
  } catch (error) {
    console.error('Error fetching entries:', error);
    res.status(500).json({ error: 'Failed to fetch entries' });
  }
});

// Create a new entry
router.post('/', async (req, res) => {
  try {
    const { userId, prompt, content, mood } = req.body;

    if (!userId || !prompt || !content) {
      return res.status(400).json({
        error: 'userId, prompt, and content are required'
      });
    }

    const entry = new Entry({
      userId,
      prompt,
      content,
      mood: mood || 'neutral',
    });

    await entry.save();
    res.status(201).json(entry);
  } catch (error) {
    console.error('Error creating entry:', error);
    res.status(500).json({ error: 'Failed to create entry' });
  }
});

// Get a specific entry by ID
router.get('/:id', async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json(entry);
  } catch (error) {
    console.error('Error fetching entry:', error);
    res.status(500).json({ error: 'Failed to fetch entry' });
  }
});

// Delete an entry
router.delete('/:id', async (req, res) => {
  try {
    const entry = await Entry.findByIdAndDelete(req.params.id);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json({ message: 'Entry deleted successfully' });
  } catch (error) {
    console.error('Error deleting entry:', error);
    res.status(500).json({ error: 'Failed to delete entry' });
  }
});

module.exports = router;
