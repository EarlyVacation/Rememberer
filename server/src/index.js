require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rememberer', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Rememberer server is running' });
});

// API Routes
const entriesRouter = require('./routes/entries');
const promptsRouter = require('./routes/prompts');
app.use('/api/entries', entriesRouter);
app.use('/api/prompts', promptsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

