import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['vc', 'provc', 'dean', 'director', 'hod', 'faculty'],
      required: true,
    },
    school: { type: String },
    department: { type: String },
    classCode: { type: String }, // e.g. "DS-5th-Sem-A"
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);

