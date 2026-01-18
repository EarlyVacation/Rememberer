require('dotenv').config();
const mongoose = require('mongoose');
const Prompt = require('../src/models/Prompt');

const prompts = [
  // Reflection prompts
  { text: "What made you smile today?", category: "reflection" },
  { text: "What challenged you today and how did you handle it?", category: "reflection" },
  { text: "What's something new you learned recently?", category: "reflection" },
  { text: "How are you feeling right now, and why?", category: "reflection" },
  { text: "What's one thing you'd like to improve about today?", category: "reflection" },

  // Gratitude prompts
  { text: "What are three things you're grateful for today?", category: "gratitude" },
  { text: "Who in your life are you most thankful for, and why?", category: "gratitude" },
  { text: "What's a small moment today that brought you joy?", category: "gratitude" },
  { text: "What's something about yourself you're proud of?", category: "gratitude" },
  { text: "What's a comfort or privilege you often take for granted?", category: "gratitude" },

  // Goals prompts
  { text: "What's one small step you can take tomorrow toward your goals?", category: "goals" },
  { text: "Where do you see yourself in one year?", category: "goals" },
  { text: "What's a skill you'd like to develop, and why?", category: "goals" },
  { text: "What does success look like to you?", category: "goals" },
  { text: "What's holding you back from achieving your dreams?", category: "goals" },

  // Memories prompts
  { text: "What's your favorite memory from this month?", category: "memories" },
  { text: "Describe a moment when you felt truly happy.", category: "memories" },
  { text: "What's a childhood memory that still makes you smile?", category: "memories" },
  { text: "Who from your past do you think about often?", category: "memories" },
  { text: "What's a place that holds special meaning for you?", category: "memories" },

  // Creativity prompts
  { text: "If you could live anywhere in the world, where would it be and why?", category: "creativity" },
  { text: "What would you do if you had a completely free day tomorrow?", category: "creativity" },
  { text: "If you could have dinner with anyone, living or dead, who would it be?", category: "creativity" },
  { text: "What's something you've always wanted to try but haven't yet?", category: "creativity" },
  { text: "If you could give your younger self one piece of advice, what would it be?", category: "creativity" },
];

async function seedPrompts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing prompts (optional - remove this if you want to keep existing ones)
    await Prompt.deleteMany({});
    console.log('Cleared existing prompts');

    // Insert new prompts
    const result = await Prompt.insertMany(prompts);
    console.log(`Successfully added ${result.length} prompts to the database!`);

    // Show breakdown by category
    const categories = ['reflection', 'gratitude', 'goals', 'memories', 'creativity'];
    console.log('\nPrompts by category:');
    for (const category of categories) {
      const count = await Prompt.countDocuments({ category });
      console.log(`  ${category}: ${count} prompts`);
    }

    // Disconnect
    await mongoose.disconnect();
    console.log('\nDone! Database disconnected.');
  } catch (error) {
    console.error('Error seeding prompts:', error);
    process.exit(1);
  }
}

seedPrompts();
