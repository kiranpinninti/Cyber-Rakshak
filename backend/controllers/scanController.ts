import { Request, Response } from 'express';
import { ThreatIntelligenceService } from '../services/threatIntelligenceService';

export const scanUrl = async (req: Request, res: Response) => {
  try {
    const { url } = req.body;
    const lang = req.headers['x-language'] as string || 'en';
    if (!url) {
      return res.status(400).json({ success: false, message: 'URL is required' });
    }
    const result = await ThreatIntelligenceService.scanUrl(url);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('URL scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};

export const scanIp = async (req: Request, res: Response) => {
  try {
    const { ip } = req.body;
    if (!ip) {
      return res.status(400).json({ success: false, message: 'IP address is required' });
    }
    const result = await ThreatIntelligenceService.scanIp(ip);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('IP scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};

export const scanMessage = (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message text is required' });
    }
    const result = ThreatIntelligenceService.scanMessage(message);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('Message scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};

export const scanUpi = (req: Request, res: Response) => {
  try {
    const { upi } = req.body;
    if (!upi) {
      return res.status(400).json({ success: false, message: 'UPI handle or QR payload is required' });
    }
    const result = ThreatIntelligenceService.scanUpi(upi);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('UPI scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};

export const scanPassword = (req: Request, res: Response) => {
  try {
    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ success: false, message: 'Password is required' });
    }
    const result = ThreatIntelligenceService.analyzePassword(password);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('Password scan error:', error);
    res.status(500).json({ success: false, message: 'Analysis failed', error: error?.message });
  }
};

export const scanEmail = (req: Request, res: Response) => {
  try {
    const { emailText } = req.body;
    if (!emailText) {
      return res.status(400).json({ success: false, message: 'Email text is required' });
    }
    const result = ThreatIntelligenceService.scanEmail(emailText);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('Email scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};

export const scanJob = (req: Request, res: Response) => {
  try {
    const { jobText } = req.body;
    if (!jobText) {
      return res.status(400).json({ success: false, message: 'Job text is required' });
    }
    const result = ThreatIntelligenceService.scanJob(jobText);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('Job scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};

export const scanLoan = (req: Request, res: Response) => {
  try {
    const { loanText } = req.body;
    if (!loanText) {
      return res.status(400).json({ success: false, message: 'Loan text is required' });
    }
    const result = ThreatIntelligenceService.scanLoan(loanText);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('Loan scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};

export const scanScreenshot = (req: Request, res: Response) => {
  try {
    const { screenshotText } = req.body;
    if (!screenshotText) {
      return res.status(400).json({ success: false, message: 'Screenshot text is required' });
    }
    const result = ThreatIntelligenceService.scanScreenshotText(screenshotText);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('Screenshot scan error:', error);
    res.status(500).json({ success: false, message: 'Scan failed', error: error?.message });
  }
};
