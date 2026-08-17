import axios from 'axios';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class GeminiCyberAdvisorService {
  /**
   * Get AI response for cyber incidents, prevention advice, and threat analysis
   */
  static async getAdvice(prompt: string, chatHistory: ChatMessage[] = [], language: string = 'en'): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey.trim() !== '' && apiKey !== 'your_gemini_api_key_here') {
      try {
        const systemInstruction = `You are "Cyber Rakshak AI", a specialized Indian Cybersecurity Expert and Emergency Incident Responder.
You guide citizens, students, and businesses on digital safety, online fraud protection, recovering from cyber scams (UPI fraud, Digital Arrest, SIM swap, KYC scams, Sextortion, Ransomware, Phishing), preserving digital evidence, and reporting crimes to 1930 (National Cyber Crime Helpline) & cybercrime.gov.in.
Provide structured, step-by-step, actionable advice in ${language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : language === 'ta' ? 'Tamil' : 'English'}.
Highlight:
1. Immediate Golden Hour actions (Block account, freeze UPI, call 1930)
2. Evidence preservation (Screenshots, transaction reference numbers, headers)
3. Applicable Indian IT Act sections (e.g., Sec 66C, 66D)
4. Preventative rules for the future.`;

        const contents = [
          { role: 'user', parts: [{ text: systemInstruction }] },
          ...chatHistory.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          })),
          { role: 'user', parts: [{ text: prompt }] }
        ];

        const response = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          { contents },
          { headers: { 'Content-Type': 'application/json' }, timeout: 12000 }
        );

        const candidates = response.data?.candidates;
        if (candidates && candidates[0]?.content?.parts[0]?.text) {
          return candidates[0].content.parts[0].text;
        }
      } catch (error: any) {
        console.warn('Gemini API query failed, falling back to built-in cybersecurity expert engine:', error?.message || error);
      }
    }

    // Built-in intelligent cyber advisor reasoning engine
    return this.generateFallbackAdvice(prompt, language);
  }

  private static generateFallbackAdvice(prompt: string, language: string): string {
    const p = prompt.toLowerCase();

    // 1. Digital Arrest Scam
    if (p.includes('digital arrest') || p.includes('cbi') || p.includes('police') || p.includes('parcel') || p.includes('customs') || p.includes('skype')) {
      return `🛡️ **CYBER RAKSHAK EMERGENCY NOTICE: DIGITAL ARREST FRAUD**

🚨 **REALITY CHECK:** 
There is **NO SUCH THING as "Digital Arrest"** in Indian Law or the Indian Criminal Procedure Code (CrPC). Genuine Police, ED, CBI, or Customs officers **NEVER** contact citizens via WhatsApp/Skype video calls to arrest them or demand money for clearance.

⚡ **IMMEDIATE ACTION PLAN:**
1. **Disconnect the call immediately:** Do not engage further, argue, or panic. Block and report the caller.
2. **Do NOT transfer any money:** They may threaten you with fake Supreme Court orders or CBI letters. They are 100% counterfeit.
3. **Dial 1930 Helpline immediately:** Call 1930 (National Cyber Crime Helpline) if you already transferred money, within the 2-hour Golden Window to freeze beneficiary accounts.
4. **Lodge Complaint on National Cyber Crime Portal:** File a report at [cybercrime.gov.in](https://cybercrime.gov.in) under "Financial Fraud / Impersonation".
5. **Applicable Legal Sections:** Indian Penal Code (IPC) Sec 419/420 (Cheating by Impersonation) & Indian IT Act 2000 Sec 66D.`;
    }

    // 2. UPI / Bank Account Fraud
    if (p.includes('upi') || p.includes('money deducted') || p.includes('lost money') || p.includes('scam') || p.includes('fraud') || p.includes('transferred')) {
      return `🛡️ **CYBER RAKSHAK EMERGENCY ACTION: FINANCIAL SCAM RECOVERY**

⏱️ **THE GOLDEN HOUR RULE (Within 2-4 Hours):**
If you have lost money to a cyber fraud, rapid action can freeze the funds before scammers withdraw from ATMs.

⚡ **STEP-BY-STEP EMERGENCY PROTOCOL:**
1. **Call 1930 IMMEDIATELY:** This triggers the Citizen Financial Cyber Fraud Reporting and Management System (CFCFRMS) to freeze stolen funds in scammer accounts across Indian banks.
2. **Contact Bank Fraud Cell:**
   - Call your bank's dedicated 24/7 fraud helpline and request an urgent "Chargeback / Lien on Beneficiary Account".
   - Block your Debit/Credit card and freeze NetBanking/UPI immediately.
3. **Gather Evidence:**
   - UPI Transaction Reference ID (12-digit UTR number)
   - Screenshot of payment receipt and scammer's UPI ID / Phone number
   - Call records and chat messages.
4. **File FIR on Cyber Portal:** Register formal complaint at [cybercrime.gov.in](https://cybercrime.gov.in) with all evidence screenshots and UTR numbers.
5. **IT Act Provisions:** Violation of Section 66D (Cheating by personation using computer resource) punishable with up to 3 years imprisonment.`;
    }

    // 3. OTP Shared / Remote Access App (AnyDesk, TeamViewer)
    if (p.includes('otp') || p.includes('anydesk') || p.includes('teamviewer') || p.includes('rustdesk') || p.includes('quicksupport') || p.includes('screen share')) {
      return `🛡️ **URGENT: DEVICE COMPROMISE & OTP BREACH PROTOCOL**

🚨 **CRITICAL STEPS IN NEXT 5 MINUTES:**
1. **Turn ON Airplane Mode & Disconnect Internet:** Immediately cut Wi-Fi and mobile data to break the scammer's live remote control session.
2. **Uninstall Remote Apps:** Go to Settings -> Apps -> Uninstall AnyDesk, TeamViewer, RustDesk, QuickSupport or any unknown recently downloaded .APK files.
3. **Lock Bank Accounts:** Call your bank from a different phone and request immediate temporary suspension of NetBanking and UPI.
4. **Factory Reset Recommended:** If an APK was installed, perform a clean Factory Reset after backing up contacts and photos.
5. **Change All Passwords:** From a safe secondary device, change passwords for Gmail, Apple ID, Banking, and WhatsApp (Enable Two-Factor Authentication 2FA).`;
    }

    // 4. Phishing link clicked
    if (p.includes('link') || p.includes('clicked') || p.includes('website') || p.includes('sms')) {
      return `🛡️ **SUSPICIOUS LINK / PHISHING RESPONSE GUIDE**

🔍 **WHAT TO DO IF YOU CLICKED A SUSPICIOUS LINK:**
1. **Did you enter credentials or OTP?**
   - If YES: Immediately change the password of that account from an incognito tab and revoke all active sessions.
2. **Did a file/APK automatically download?**
   - Go to your Downloads folder and Delete it immediately without opening.
3. **Clear Browser Cache & Cookies:**
   - Open browser settings -> Clear browsing data, cookies, and stored website permissions.
4. **Scan Device with Antivirus:** Run a full scan using Google Play Protect or a trusted mobile antivirus.`;
    }

    // 5. Default Comprehensive Cybersecurity Advisory
    return `🛡️ **CYBER RAKSHAK AI DEFENSE ADVISOR**

Thank you for consulting Cyber Rakshak. Here is your security guidance:

🔑 **KEY GOLDEN RULES OF CYBER SAFETY IN INDIA:**
1. **Never Share OTP or PIN:** Legitimate bank staff, delivery agents, or support teams will NEVER ask for your OTP, UPI PIN, or CVV.
2. **UPI PIN is ONLY for Sending Money:** You never need to enter your PIN or scan a QR code to receive money, refunds, or lottery prizes.
3. **Beware of Urgent Demands:** Electricity power cut notices, KYC block warnings, and courier package claims are top phishing pretexts.
4. **Official Portals:** Always verify government notices on \`.gov.in\` or official bank domains.
5. **National Cyber Crime Helpline:** **1930** (Toll-Free 24x7) and official portal [cybercrime.gov.in](https://cybercrime.gov.in).

How else can I assist with your cyber security or incident response?`;
  }
}
