import express from 'express';
import { createReport, getMyReports } from '../controllers/reportController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.use(protect);

router.post('/', createReport);
router.get('/', getMyReports);

export default router;
