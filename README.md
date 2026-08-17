# Cyber Rakshak

**"Advanced cybersecurity technology behind the scenes. Simple protection for everyone."**

Cyber Rakshak is an end-to-end, rural-friendly, multilingual cybersecurity platform designed to protect first-time internet users and senior citizens from online fraud, scams, and digital threats.

## Architecture
- **Frontend**: React + Vite + TypeScript + TailwindCSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB
- **AI Integration**: Google Gemini API
- **Threat Intelligence**: Local Heuristics + OCR (Tesseract.js) + API configurations

## Features
- ✅ **Multilingual System**: 13 Indian languages supported natively (i18next).
- ✅ **Check Link / Message / Email / QR / Screenshot**: Rule-based detection and AI analysis.
- ✅ **Local OCR**: Images are parsed completely locally using Tesseract.js to guarantee privacy.
- ✅ **AI Assistant**: Web Speech API integrated Gemini assistant tailored for cyber safety.
- ✅ **Report Fraud**: Internal robust reporting mechanism with tracking.
- ✅ **Emergency Help**: 1930 integration with step-by-step guidance.
- ✅ **Privacy First**: Strict JWT, passwords tested locally, zero sensitive logging.

---

## Deployment Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas cluster (or local instance)

### 1. Database Setup
1. Create a MongoDB database.
2. Obtain your MongoDB Connection URI.

### 2. Environment Configuration
Copy the `.env.example` to `.env` in both `frontend` and `backend` directories.

**Backend `.env`**:
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secure_jwt_secret
GEMINI_API_KEY=your_gemini_key
GOOGLE_SAFE_BROWSING_API_KEY=optional
VIRUSTOTAL_API_KEY=optional
URLSCAN_API_KEY=optional
ABUSEIPDB_API_KEY=optional
```

**Frontend `.env`**:
```env
VITE_API_URL=http://your-production-domain.com/api
```

### 3. Running Locally
**Backend**:
```bash
cd backend
npm install
npm run dev
```

**Frontend**:
```bash
cd frontend
npm install
npm run dev
```

### 4. Production Build

**Backend**:
```bash
cd backend
npm install
npm run build
npm start
```

**Frontend**:
```bash
cd frontend
npm install
npm run build
```
Host the `frontend/dist` directory on Vercel, Netlify, or an Nginx server.
