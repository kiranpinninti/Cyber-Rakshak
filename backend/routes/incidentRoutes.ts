import express from 'express';
import { generateComplaint } from '../controllers/incidentController';

const router = express.Router();

router.post('/generate-complaint', generateComplaint);

export default router;
