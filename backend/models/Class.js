import mongoose from 'mongoose';

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // e.g. "DS 5th Sem A"
    code: { type: String, required: true, unique: true }, // e.g. "DS-5th-Sem-A"
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    year: { type: Number },
    section: { type: String },
    classTeacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Class', classSchema);

