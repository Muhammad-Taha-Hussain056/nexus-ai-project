import mongoose from 'mongoose';

const aiModelSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  org: { type: String, required: true },
  lab: { type: String, required: true },
  icon: { type: String, required: true },
  bg: { type: String, required: true },
  desc: { type: String, required: true },
  tags: { type: [String], default: [] },
  rating: { type: String, default: '5.0' },
  price: { type: String, default: 'Free' },
  badge: { type: String, default: '' },
  badgeClass: { type: String, default: '' },
});

export default mongoose.model('AiModel', aiModelSchema);
