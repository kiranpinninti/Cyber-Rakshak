import React, { useState } from 'react';
import {
  Search,
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  Globe,
  MessageSquare,
  CreditCard,
  Server,
  Lock,
  QrCode,
  CheckCircle,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { scanAPI } from '../services/api';
import type { ScanResult } from '../types';

export const UnifiedScanner: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'url' | 'message' | 'upi' | 'ip' | 'password' | 'qr'>('url');
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Scanner Presets for Instant Testing
  const urlPresets = [
    { label: 'Fake SBI KYC Phishing (Dangerous)', val: 'http://sbi-kyc-verify.top/login' },
    { label: 'Free Recharge Scam (High Risk)', val: 'http://free-5g-recharge-offer.xyz/claim' },
    { label: 'Legitimate Portal (Clean)', val: 'https://cybercrime.gov.in' },
  ];

  const messagePresets = [
    {
      label: 'Digital Arrest Threat Scam',
      val: 'URGENT: This is Inspector Ramesh from CBI Delhi. A FedEx courier parcel in your name containing illegal drugs & 5 fake passports has been seized. Video call on Skype immediately or warrant will be executed for digital arrest and fund seizure.',
    },
    {
      label: 'Electricity Bill Cut Tonight',
      val: 'Dear Consumer, Your Electricity power will be disconnected tonight at 9:30 PM because your previous month bill was not updated. Please immediately call Electricity Officer at 9812345678.',
    },
    {
      label: 'Telegram Part-time Like Task Scam',
      val: 'Greetings! Part-time work from home vacancy. Earn ₹2000 - ₹5000 daily just by liking YouTube videos and rating hotels. Contact Manager on Telegram: https://t.me/parttime_earn_daily',
    },
    {
      label: 'Bank KYC APK Keylogger Scam',
      val: 'SBI YONO Alert: Dear Customer your SBI netbanking is blocked due to incomplete PAN card KYC. Download and install SBI-Quick-KYC.apk immediately from bit.ly/sbi-kyc-app to activate.',
    },
  ];

  const upiPresets = [
    { label: 'Fake Support Handle (High Risk)', val: 'phonepe.customercare.refund@paytm' },
    { label: 'OLX Armed Forces Scam', val: 'army.defence.officer@okaxis' },
    { label: 'UPI Collect Request Deception', val: 'upi://pay?pa=cashback.bot@upi&pn=CashbackRefund&am=2500&tn=EnterPINToReceiveRefund' },
    { label: 'Normal Verified Handle', val: 'user123@oksbi' },
  ];

  const ipPresets = [
    { label: 'Known Tor Exit Node Scanner', val: '185.220.101.5' },
    { label: 'Bulletproof Botnet Host', val: '45.154.255.10' },
    { label: 'Public DNS Server (Clean)', val: '8.8.8.8' },
  ];

  const handleScan = async (overrideValue?: string) => {
    const target = overrideValue !== undefined ? overrideValue : inputVal;
    if (!target.trim()) {
      setErrorMsg('Please enter a valid input to scan');
      return;
    }

    setErrorMsg(null);
    setLoading(true);
    setResult(null);

    try {
      let res: ScanResult;
      if (activeSubTab === 'url') {
        res = await scanAPI.scanUrl(target);
      } else if (activeSubTab === 'message') {
        res = await scanAPI.scanMessage(target);
      } else if (activeSubTab === 'upi') {
        res = await scanAPI.scanUpi(target);
      } else if (activeSubTab === 'ip') {
        res = await scanAPI.scanIp(target);
      } else if (activeSubTab === 'password') {
        res = await scanAPI.scanPassword(target);
      } else {
        // QR Code payload scan (analyzes URL or UPI in QR)
        if (target.startsWith('upi://') || target.includes('@')) {
          res = await scanAPI.scanUpi(target);
          res.type = 'QR';
        } else {
          res = await scanAPI.scanUrl(target);
          res.type = 'QR';
        }
      }
      setResult(res);
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.message || 'Failed to complete threat scan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getVerdictBadge = (verdict: ScanResult['verdict']) => {
    switch (verdict) {
      case 'SAFE':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <CheckCircle className="w-3.5 h-3.5" /> VERIFIED SAFE
          </span>
        );
      case 'LOW_RISK':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30">
            <CheckCircle className="w-3.5 h-3.5" /> LOW RISK
          </span>
        );
      case 'SUSPICIOUS':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-yellow-500/15 text-yellow-400 border border-yellow-500/30">
            <AlertTriangle className="w-3.5 h-3.5" /> SUSPICIOUS PATTERNS
          </span>
        );
      case 'DANGEROUS':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/15 text-orange-400 border border-orange-500/30">
            <AlertTriangle className="w-3.5 h-3.5" /> HIGH THREAT DETECTED
          </span>
        );
      case 'CRITICAL':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse">
            <AlertOctagon className="w-3.5 h-3.5" /> CRITICAL SCAM MALICIOUS
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-cyan-400" /> Unified Cyber Threat Scanner
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Deep heuristic & threat database verification for Phishing Links, Scam SMS, UPI Handles, IPs, Passwords & QR codes.
        </p>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-900/80 rounded-xl border border-slate-800">
        <button
          onClick={() => { setActiveSubTab('url'); setResult(null); setInputVal(''); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeSubTab === 'url' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Globe className="w-4 h-4" /> URL / Website Phishing
        </button>
        <button
          onClick={() => { setActiveSubTab('message'); setResult(null); setInputVal(''); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeSubTab === 'message' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <MessageSquare className="w-4 h-4" /> SMS & WhatsApp Scam
        </button>
        <button
          onClick={() => { setActiveSubTab('upi'); setResult(null); setInputVal(''); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeSubTab === 'upi' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <CreditCard className="w-4 h-4" /> UPI & Payment Fraud
        </button>
        <button
          onClick={() => { setActiveSubTab('ip'); setResult(null); setInputVal(''); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeSubTab === 'ip' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Server className="w-4 h-4" /> IP Intelligence
        </button>
        <button
          onClick={() => { setActiveSubTab('password'); setResult(null); setInputVal(''); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeSubTab === 'password' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Lock className="w-4 h-4" /> Password Breach Checker
        </button>
        <button
          onClick={() => { setActiveSubTab('qr'); setResult(null); setInputVal(''); }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
            activeSubTab === 'qr' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <QrCode className="w-4 h-4" /> QR Code Payload
        </button>
      </div>

      {/* Input Card */}
      <div className="glass-card p-6 border border-slate-800">
        {/* URL Scanner Form */}
        {activeSubTab === 'url' && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Enter Suspicious URL or Domain
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Globe className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="e.g. http://sbi-kyc-update.xyz or claim-gift.top"
                  className="input-field pl-10 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                />
              </div>
              <button
                onClick={() => handleScan()}
                disabled={loading}
                className="btn-primary py-2.5 px-6 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>{loading ? 'Analyzing...' : 'Scan URL'}</span>
              </button>
            </div>

            {/* Quick Test Presets */}
            <div className="pt-2">
              <span className="text-xs text-slate-400 mr-2">Try Real Examples:</span>
              <div className="inline-flex flex-wrap gap-2 mt-1">
                {urlPresets.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => { setInputVal(p.val); handleScan(p.val); }}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SMS / WhatsApp Message Form */}
        {activeSubTab === 'message' && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Paste Suspicious SMS, WhatsApp Message, or Email Text
            </label>
            <div className="space-y-3">
              <textarea
                rows={4}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Paste the full suspicious text message received..."
                className="input-field text-sm"
              ></textarea>
              <div className="flex justify-end">
                <button
                  onClick={() => handleScan()}
                  disabled={loading}
                  className="btn-primary py-2.5 px-6 text-sm font-semibold cursor-pointer"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  <span>{loading ? 'Analyzing Text...' : 'Analyze Message for Scams'}</span>
                </button>
              </div>
            </div>

            {/* Presets */}
            <div className="pt-2">
              <span className="text-xs text-slate-400 block mb-1.5">Common Indian Scam Presets:</span>
              <div className="flex flex-wrap gap-2">
                {messagePresets.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => { setInputVal(p.val); handleScan(p.val); }}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* UPI Scanner Form */}
        {activeSubTab === 'upi' && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Enter UPI ID (VPA) or UPI Deep Link String
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <CreditCard className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="e.g. phonepe.refund.support@paytm or upi://pay?..."
                  className="input-field pl-10 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                />
              </div>
              <button
                onClick={() => handleScan()}
                disabled={loading}
                className="btn-primary py-2.5 px-6 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>{loading ? 'Verifying...' : 'Verify UPI ID'}</span>
              </button>
            </div>

            <div className="pt-2">
              <span className="text-xs text-slate-400 mr-2">Test Handles:</span>
              <div className="inline-flex flex-wrap gap-2 mt-1">
                {upiPresets.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => { setInputVal(p.val); handleScan(p.val); }}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* IP Scanner Form */}
        {activeSubTab === 'ip' && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Enter IPv4 or IPv6 Address
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Server className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="e.g. 185.220.101.5 or 45.154.255.10"
                  className="input-field pl-10 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                />
              </div>
              <button
                onClick={() => handleScan()}
                disabled={loading}
                className="btn-primary py-2.5 px-6 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>{loading ? 'Checking...' : 'Lookup IP'}</span>
              </button>
            </div>

            <div className="pt-2">
              <span className="text-xs text-slate-400 mr-2">Test IP Targets:</span>
              <div className="inline-flex flex-wrap gap-2 mt-1">
                {ipPresets.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => { setInputVal(p.val); handleScan(p.val); }}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Password Strength Form */}
        {activeSubTab === 'password' && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Test Password Entropy & Known Breach Vulnerability
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Type or paste a test password..."
                  className="input-field pl-10 text-sm font-mono"
                  onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                />
              </div>
              <button
                onClick={() => handleScan()}
                disabled={loading}
                className="btn-primary py-2.5 px-6 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                <span>{loading ? 'Auditing...' : 'Audit Strength'}</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              🔒 Safe Client Analysis: Your password string is strictly analyzed in volatile memory for security patterns.
            </p>
          </div>
        )}

        {/* QR Code Form */}
        {activeSubTab === 'qr' && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Scan or Paste Decoded QR Code URL / UPI String
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <QrCode className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Paste QR payload (e.g. upi://pay?pa=... or https://...)"
                  className="input-field pl-10 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                />
              </div>
              <button
                onClick={() => handleScan()}
                disabled={loading}
                className="btn-primary py-2.5 px-6 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>{loading ? 'Inspecting...' : 'Inspect QR Payload'}</span>
              </button>
            </div>

            <div className="pt-2">
              <span className="text-xs text-slate-400 mr-2">Sample QR Traps:</span>
              <button
                onClick={() => {
                  const val = 'upi://pay?pa=fake.cashback@paytm&pn=PhonePeCashback&am=4999&tn=EnterPINToClaim4999';
                  setInputVal(val);
                  handleScan(val);
                }}
                className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer"
              >
                Fake Cashback QR Payload
              </button>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="glass-card p-6 border-t-4 border-t-blue-500 space-y-6 animate-scaleIn">
          {/* Top Result Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-white">Threat Assessment Report</h3>
                {getVerdictBadge(result.verdict)}
              </div>
              <p className="text-xs font-mono text-slate-400 mt-1 break-all">
                Target: <span className="text-slate-200">{result.target}</span>
              </p>
            </div>

            {/* Risk Gauge */}
            <div className="flex items-center gap-3 bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-800">
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Risk Score</span>
                <span className={`text-2xl font-black ${
                  result.riskScore >= 70 ? 'text-red-400' : result.riskScore >= 40 ? 'text-yellow-400' : 'text-emerald-400'
                }`}>
                  {result.riskScore} <span className="text-xs text-slate-500 font-normal">/ 100</span>
                </span>
              </div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center border-4 border-slate-800" style={{
                borderColor: result.riskScore >= 70 ? '#ef4444' : result.riskScore >= 40 ? '#eab308' : '#10b981'
              }}>
                <ShieldAlert className={`w-5 h-5 ${
                  result.riskScore >= 70 ? 'text-red-400' : result.riskScore >= 40 ? 'text-yellow-400' : 'text-emerald-400'
                }`} />
              </div>
            </div>
          </div>

          {/* Threat Indicators & Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Detected Threat Flags */}
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                Detected Threat Signatures
              </h4>
              <div className="space-y-2">
                {result.threatTypes.map((tag, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 bg-slate-900/60 rounded-lg border border-slate-800 text-xs"
                  >
                    <span className="font-mono text-red-400 font-semibold">{tag}</span>
                    <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">FLAGGED</span>
                  </div>
                ))}
              </div>

              {/* Technical Breakdown */}
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mt-5 mb-3">
                Analysis Breakdown
              </h4>
              <div className="bg-slate-900/70 rounded-xl p-3 border border-slate-800 text-xs space-y-2 font-mono">
                {Object.entries(result.details).map(([k, v]) => (
                  <div key={k} className="flex items-start justify-between gap-2 border-b border-slate-800/60 pb-1 last:border-0">
                    <span className="text-slate-400">{k}:</span>
                    <span className="text-slate-200 text-right break-all font-sans">
                      {typeof v === 'object' ? JSON.stringify(v) : String(v)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations & Action Plan */}
            <div className="flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Safety Recommendations & Emergency Actions
                </h4>
                <div className="space-y-2.5">
                  {result.recommendations.map((rec, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-200 leading-relaxed"
                    >
                      <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => copyToClipboard(JSON.stringify(result, null, 2))}
                  className="btn-secondary text-xs py-2 px-3 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Scan Report' : 'Copy Full Report'}</span>
                </button>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-red-400 hover:text-red-300 font-semibold inline-flex items-center gap-1"
                >
                  Report to Cyber Cell <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
