import express from 'express';
import { chatWithAdvisor } from '../controllers/aiController';

const router = express.Router();

router.post('/chat', chatWithAdvisor);

export default router;
