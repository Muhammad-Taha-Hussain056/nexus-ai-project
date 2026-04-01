import mongoose from 'mongoose';
import dotenv from 'dotenv';
import AiModel from './models/AiModel.js';
import Agent from './models/Agent.js';
import Research from './models/Research.js';
import { models } from './data/models.js';

dotenv.config();

const agentTemplates = [
  { id: 'research-agent', title: 'Research Agent', description: 'Automates web research...', icon: '🔍', tags: ['Web search'], model: 'GPT-4o' },
  { id: 'customer-support', title: 'Customer Support Agent', description: 'Handles tickets...', icon: '💼', tags: ['Ticketing'], model: 'GPT-4o' },
  { id: 'code-review', title: 'Code Review Agent', description: 'Reviews pull requests...', icon: '💻', tags: ['GitHub'], model: 'Claude 3.7' }
];

const researchFeed = [
  { id: 'r1', date: { month: 'MAR', day: '26' }, lab: 'Google DeepMind', title: 'Gemini 2.5 Pro...', description: 'Scores 83.2%...' },
  { id: 'r2', date: { month: 'MAR', day: '22' }, lab: 'MIT CSAIL', title: 'Scaling laws...', description: 'Research reveals...' }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log('✅ Connected to MongoDB for seeding');

    await AiModel.deleteMany({});
    await AiModel.insertMany(models);
    console.log(`✅ Seeded ${models.length} ai-models`);

    await Agent.deleteMany({});
    await Agent.insertMany(agentTemplates);
    console.log(`✅ Seeded ${agentTemplates.length} agents`);

    await Research.deleteMany({});
    await Research.insertMany(researchFeed);
    console.log(`✅ Seeded ${researchFeed.length} research entries`);

    console.log('🚀 Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
};

seedDB();
