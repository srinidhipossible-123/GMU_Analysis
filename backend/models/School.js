import mongoose from 'mongoose';

const schoolSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true }, // e.g. ENGG
  },
  { timestamps: true }
);

export default mongoose.model('School', schoolSchema);

