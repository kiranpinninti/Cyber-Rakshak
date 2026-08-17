import { Request, Response } from 'express';

// In-memory threat reports store for community warnings
let communityReports: Array<{
  id: string;
  scamType: string;
  sourceChannel: string;
  description: string;
  reportedTarget: string;
  state: string;
  lossAmount?: number;
  reportedAt: string;
  upvotes: number;
}> = [
  {
    id: 'REP-101',
    scamType: 'Digital Arrest / Fake CBI Video Call',
    sourceChannel: 'WhatsApp / Skype',
    description: 'Received call claiming parcel from FedEx contained passports and drugs. Fake police ID shown on video call demanding ₹3,50,000 security deposit.',
    reportedTarget: '+91-98765-XXXXX',
    state: 'Maharashtra',
    lossAmount: 0,
    reportedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    upvotes: 42,
  },
  {
    id: 'REP-102',
    scamType: 'Electricity Bill Power Cut Scam',
    sourceChannel: 'SMS',
    description: 'SMS: "Dear Consumer your electricity will be disconnected at 9:30 PM tonight due to unpaid bill. Call officer 98213XXXXX".',
    reportedTarget: '+91-98213-XXXXX',
    state: 'Delhi NCR',
    lossAmount: 15000,
    reportedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    upvotes: 38,
  },
  {
    id: 'REP-103',
    scamType: 'Telegram WFH / YouTube Like Task Scam',
    sourceChannel: 'Telegram',
    description: 'Paid ₹150 for 3 YouTube likes, then asked to deposit ₹5,000 into prepaid crypto account for VIP tier tasks. Money frozen.',
    reportedTarget: 't.me/GlobalRatingsAdmin',
    state: 'Karnataka',
    lossAmount: 45000,
    reportedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    upvotes: 65,
  },
  {
    id: 'REP-104',
    scamType: 'Fake SBI YONO PAN Update APK',
    sourceChannel: 'WhatsApp',
    description: 'Received message claiming SBI YONO account blocked. Link pointed to `sbi-yono-update.apk` malicious keylogger.',
    reportedTarget: 'http://sbi-kyc-verify.top',
    state: 'Uttar Pradesh',
    lossAmount: 0,
    reportedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    upvotes: 51,
  },
];

export const getThreatFeed = (req: Request, res: Response) => {
  try {
    const stats = {
      activeThreatLevel: 'ELEVATED (LEVEL 3)',
      scamsReported24h: 1420,
      totalBlockedMaliciousUrls: 48290,
      topScamVectors: [
        { name: 'Digital Arrest / Fake Police', percentage: 34, risk: 'CRITICAL' },
        { name: 'Task & Part-time Job Scams', percentage: 28, risk: 'HIGH' },
        { name: 'Bank KYC & APK Trojans', percentage: 21, risk: 'HIGH' },
        { name: 'Electricity / Utility Bill Phishing', percentage: 11, risk: 'MEDIUM' },
        { name: 'UPI Refund & QR Traps', percentage: 6, risk: 'MEDIUM' },
      ],
      stateWiseIncidents: [
        { state: 'Maharashtra', count: 320 },
        { state: 'Delhi NCR', count: 285 },
        { state: 'Karnataka', count: 240 },
        { state: 'Uttar Pradesh', count: 210 },
        { state: 'Telangana', count: 180 },
        { state: 'Tamil Nadu', count: 155 },
        { state: 'Gujarat', count: 130 },
      ]
    };

    res.status(200).json({
      success: true,
      data: {
        stats,
        recentReports: communityReports,
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch threat feed' });
  }
};

export const reportScam = (req: Request, res: Response) => {
  try {
    const { scamType, sourceChannel, description, reportedTarget, state, lossAmount } = req.body;

    if (!scamType || !description) {
      return res.status(400).json({ success: false, message: 'Scam type and description are required' });
    }

    const newReport = {
      id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
      scamType,
      sourceChannel: sourceChannel || 'Online / SMS',
      description,
      reportedTarget: reportedTarget || 'Hidden / Unknown',
      state: state || 'Pan-India',
      lossAmount: Number(lossAmount) || 0,
      reportedAt: new Date().toISOString(),
      upvotes: 1,
    };

    communityReports.unshift(newReport);
    if (communityReports.length > 50) {
      communityReports.pop();
    }

    res.status(201).json({
      success: true,
      message: 'Scam reported successfully. Added to community defense radar.',
      data: newReport,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to submit scam report' });
  }
};

export const upvoteReport = (req: Request, res: Response) => {
  const { id } = req.params;
  const report = communityReports.find(r => r.id === id);
  if (report) {
    report.upvotes += 1;
    return res.status(200).json({ success: true, data: report });
  }
  res.status(404).json({ success: false, message: 'Report not found' });
};
