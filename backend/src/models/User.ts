import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, default: '' },
  credits: { type: Number, default: 1000 },
  onboardingData: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('User', userSchema);
