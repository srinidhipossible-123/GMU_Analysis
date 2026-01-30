import express from 'express';
import { authRequired, roleGuard } from '../middleware/roleGuard.js';

const router = express.Router();

// Class teacher-only: see own class students (stubbed)
router.get('/my-class', authRequired, roleGuard(['faculty']), async (req, res) => {
  const { classCode } = req.user || {};

  return res.json({
    classCode,
    students: [
      { name: 'Student 1', rollNumber: 'DSA001', attendancePercentage: 92, cgpa: 8.1 },
      { name: 'Student 2', rollNumber: 'DSA002', attendancePercentage: 75, cgpa: 6.9 },
    ],
  });
});

export default router;

