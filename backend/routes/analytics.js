import express from 'express';
import { authRequired, roleGuard } from '../middleware/roleGuard.js';

const router = express.Router();

// Example: VC / Dean / HOD analytics
router.get('/overview', authRequired, roleGuard(['vc', 'dean', 'hod']), async (req, res) => {
  // For now return static numbers; later connect Mongo + ai_engine
  return res.json({
    totalStudents: 1200,
    totalSchools: 4,
    totalDepartments: 12,
    highRiskStudents: 42,
  });
});

export default router;

