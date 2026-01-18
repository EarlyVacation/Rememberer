const express = require('express');
const router = express.Router();
const Prompt = require('../models/Prompt');

// Get a random daily prompt
router.get('/daily', async (req, res) => {
  try {
    const prompts = await Prompt.find({ isActive: true });

    if (prompts.length === 0) {
      return res.status(404).json({ error: 'No active prompts available' });
    }

    // Get a random prompt
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    res.json(randomPrompt);
  } catch (error) {
    console.error('Error fetching daily prompt:', error);
    res.status(500).json({ error: 'Failed to fetch daily prompt' });
  }
});

// Get all prompts
router.get('/', async (req, res) => {
  try {
    const prompts = await Prompt.find({ isActive: true });
    res.json(prompts);
  } catch (error) {
    console.error('Error fetching prompts:', error);
    res.status(500).json({ error: 'Failed to fetch prompts' });
  }
});

// Create a new prompt (admin only - you can add auth later)
router.post('/', async (req, res) => {
  try {
    const { text, category } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'text is required' });
    }

    const prompt = new Prompt({
      text,
      category: category || 'reflection',
      isActive: true,
    });

    await prompt.save();
    res.status(201).json(prompt);
  } catch (error) {
    console.error('Error creating prompt:', error);
    res.status(500).json({ error: 'Failed to create prompt' });
  }
});

module.exports = router;
