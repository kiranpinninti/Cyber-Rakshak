import express from 'express';
import {
  scanUrl,
  scanIp,
  scanMessage,
  scanUpi,
  scanPassword,
  scanEmail,
  scanJob,
  scanLoan,
  scanScreenshot
} from '../controllers/scanController';

const router = express.Router();

router.post('/url', scanUrl);
router.post('/ip', scanIp);
router.post('/message', scanMessage);
router.post('/upi', scanUpi);
router.post('/password', scanPassword);
router.post('/email', scanEmail);
router.post('/job', scanJob);
router.post('/loan', scanLoan);
router.post('/screenshot', scanScreenshot);

export default router;
