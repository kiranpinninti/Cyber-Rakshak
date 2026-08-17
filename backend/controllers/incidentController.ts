import { Request, Response } from 'express';

export const generateComplaint = (req: Request, res: Response) => {
  try {
    const {
      victimName,
      contactPhone,
      email,
      state,
      incidentDate,
      category,
      lossAmount,
      suspectDetails,
      bankOrUpiDetails,
      description,
    } = req.body;

    if (!victimName || !description || !category) {
      return res.status(400).json({ success: false, message: 'Victim name, incident category, and description are required' });
    }

    let itActSections = 'Section 66D (Punishment for cheating by personation by using computer resource) & Section 43 of Information Technology Act 2000';
    if (category.toLowerCase().includes('identity') || category.toLowerCase().includes('profile')) {
      itActSections = 'Section 66C (Identity theft), Section 66D & Section 43 of IT Act 2000';
    } else if (category.toLowerCase().includes('blackmail') || category.toLowerCase().includes('harassment') || category.toLowerCase().includes('photo')) {
      itActSections = 'Section 67 (Publishing obscene material in electronic form), Section 66E (Privacy violation) & IPC Section 506/509';
    }

    const complaintText = `To,
The Cyber Crime Police Station / Station House Officer,
Cyber Crime Investigation Cell,
State / District: ${state || 'India'}

Subject: Formal Complaint regarding Cyber Crime incident under IT Act 2000 (${category})

Respected Sir/Madam,

I, ${victimName}, residing in ${state || 'India'}, contact number ${contactPhone || 'N/A'}, email ${email || 'N/A'}, wish to lodge a formal cyber crime complaint regarding an incident of fraud/cyber offence that occurred on ${incidentDate || new Date().toISOString().split('T')[0]}.

1. NATURE OF INCIDENT:
   Category: ${category}
   Financial Loss (if any): INR ${lossAmount ? Number(lossAmount).toLocaleString('en-IN') : '0'}

2. SUSPECT / PERPETRATOR DETAILS:
   ${suspectDetails || 'Details provided in attached evidence (Phone numbers, UPI handles, URLs, and Chat logs)'}

3. BANKING / TRANSACTION DETAILS:
   ${bankOrUpiDetails || 'Attached with transaction receipts / UTR reference numbers'}

4. DETAILED STATEMENT OF INCIDENT:
   ${description}

5. APPLICABLE LEGAL PROVISIONS:
   - ${itActSections}
   - Indian Penal Code (IPC) Sections 419, 420 (Cheating & Dishonestly inducing delivery of property)

6. PRAYER:
   I kindly request you to register an FIR / Formal Incident Entry, initiate an immediate investigation, issue freeze notices to beneficiary payment banks / wallets under Section 91 of CrPC, and bring the culprits to justice.

Enclosures Attached:
[ ] Bank Transaction Statement / Payment Receipts with UTR / Reference Numbers
[ ] Screenshots of WhatsApp / Telegram / SMS Conversations
[ ] Audio / Call recordings / Video call screenshots
[ ] Copy of Victim ID Proof (Aadhaar / PAN)

Yours faithfully,
Name: ${victimName}
Date: ${new Date().toLocaleDateString('en-IN')}
Generated via Cyber Rakshak Cyber Incident Assistance System`;

    const evidenceChecklist = [
      'Original bank statement highlighting fraudulent transactions with 12-digit UTR numbers',
      'Unedited full-screen screenshots of scam SMS, WhatsApp or Telegram messages showing timestamp and phone numbers',
      'Transaction SMS received from your bank',
      'Copy of ID proof (Aadhaar Card / PAN Card / Driving License)',
      'Immediate 1930 Cyber Helpline Acknowledgement Number (if reported earlier)'
    ];

    res.status(200).json({
      success: true,
      data: {
        complaintText,
        applicableSections: itActSections,
        evidenceChecklist,
        portalUrl: 'https://cybercrime.gov.in',
        helpline: '1930 (Toll-Free 24x7)',
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to generate complaint letter', error: error?.message });
  }
};
