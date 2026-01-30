import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true },
    school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
    class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
    attendancePercentage: { type: Number, default: 100 },
    cgpa: { type: Number, default: 0 },
    riskScore: { type: Number, default: 0 }, // to be filled by AI engine
  },
  { timestamps: true }
);

export default mongoose.model('Student', studentSchema);

