import express from 'express';
import { authRequired, roleGuard } from '../middleware/roleGuard.js';

const router = express.Router();

// VC only: super admin-level data (stub)
router.get('/vc-summary', authRequired, roleGuard(['vc']), async (_req, res) => {
  return res.json({
    totalSchools: 4,
    totalDepartments: 12,
    totalFaculty: 85,
    totalStudents: 3200,
    dropoutRate: 3.2,
  });
});

export default router;

