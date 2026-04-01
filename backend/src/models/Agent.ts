import mongoose from 'mongoose';

const AgentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  tags: [String],
  model: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Agent', AgentSchema);
