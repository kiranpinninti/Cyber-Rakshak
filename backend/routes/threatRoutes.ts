import express from 'express';
import { getThreatFeed, reportScam, upvoteReport } from '../controllers/threatController';

const router = express.Router();

router.get('/feed', getThreatFeed);
router.post('/report', reportScam);
router.post('/report/:id/upvote', upvoteReport);

export default router;
