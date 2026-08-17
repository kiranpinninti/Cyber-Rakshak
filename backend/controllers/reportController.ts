import { Request, Response } from 'express';
import { Report } from '../models/Report';
import { AuthRequest } from '../middleware/authMiddleware';
import crypto from 'crypto';

export const createReport = async (req: AuthRequest, res: Response) => {
  try {
    const { fraudType, description, incidentDate, amountLost, stateLocation } = req.body;
    
    if (!fraudType || !description || !incidentDate || !stateLocation) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const reportId = `REP-${crypto.randomUUID().substring(0, 8).toUpperCase()}`;

    // Normally we'd handle file upload (evidenceUrl) via multer + S3 here, but for this simple version we skip or just save the URL if passed
    // DO NOT execute files. Just store metadata if necessary.

    const newReport = new Report({
      userId: req.user._id,
      fraudType,
      description,
      incidentDate: new Date(incidentDate),
      amountLost: amountLost || 0,
      stateLocation,
      reportId,
      status: 'Pending'
    });

    await newReport.save();

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully',
      data: {
        reportId: newReport.reportId,
        status: newReport.status,
        createdAt: newReport.createdAt
      }
    });

  } catch (error: any) {
    console.error('Create report error:', error);
    res.status(500).json({ success: false, message: 'Failed to submit report', error: error.message });
  }
};

export const getMyReports = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const reports = await Report.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reports.map(r => ({
        reportId: r.reportId,
        fraudType: r.fraudType,
        status: r.status,
        createdAt: r.createdAt,
        incidentDate: r.incidentDate
      }))
    });

  } catch (error: any) {
    console.error('Fetch reports error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch reports', error: error.message });
  }
};
