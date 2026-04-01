import mongoose from 'mongoose';

const ResearchSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  date: {
    month: { type: String, required: true },
    day: { type: String, required: true }
  },
  lab: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Research', ResearchSchema);
