import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { QrCode, AlertCircle, RefreshCw, ArrowLeft, ShieldAlert, ShieldCheck, Camera, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';
import { scanAPI } from '../services/api';
import type { ScanResult } from '../types';

export function CheckQR() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [scanMode, setScanMode] = useState<'IDLE' | 'CAMERA' | 'FILE'>('IDLE');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const stopCamera = async () => {
    try {
      const html5QrCode = new Html5Qrcode("reader");
      if (html5QrCode.isScanning) {
        await html5QrCode.stop();
        html5QrCode.clear();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const startCamera = async () => {
    setScanMode('CAMERA');
    setError(null);
    try {
      const html5QrCode = new Html5Qrcode("reader");
      await html5QrCode.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          stopCamera();
          setScanMode('IDLE');
          analyzeQR(decodedText);
        },
        () => {
          // ignore background scan errors
        }
      );
    } catch {
      setError(t('cameraError', 'Could not start camera. Please check permissions.'));
      setScanMode('IDLE');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanMode('FILE');
    setLoading(true);
    setError(null);

    try {
      const html5QrCode = new Html5Qrcode("reader");
      const decodedText = await html5QrCode.scanFile(file, true);
      analyzeQR(decodedText);
    } catch {
      setError(t('qrReadError', 'Could not read QR code from image. Ensure it is clear.'));
    } finally {
      setLoading(false);
      setScanMode('IDLE');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const analyzeQR = async (text: string) => {
    setLoading(true);
    setError(null);
    
    // Check if URL or UPI
    if (text.startsWith('http://') || text.startsWith('https://')) {
      // It's a link, use link scanner
      try {
        const data = await scanAPI.scanUrl(text);
        setResult({ ...data, type: 'QR' }); // Override type for display
      } catch {
        setError(t('scanFailed', 'Analysis failed. Please try again later.'));
      }
    } else if (text.startsWith('upi://')) {
      // It's a UPI QR
      try {
        const data = await scanAPI.scanUpi(text);
        setResult({ ...data, type: 'QR' });
      } catch {
        setError(t('scanFailed', 'Analysis failed. Please try again later.'));
      }
    } else {
      // Just some text
      try {
        const data = await scanAPI.scanMessage(text);
        setResult({ ...data, type: 'QR' });
      } catch {
        setError(t('scanFailed', 'Analysis failed. Please try again later.'));
      }
    }
    setLoading(false);
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setScanMode('IDLE');
  };

  const getSimpleVerdict = (verdict: string) => {
    switch (verdict) {
      case 'CRITICAL':
      case 'DANGEROUS':
        return {
          label: t('dangerous', '🔴 Dangerous'),
          color: 'text-red-600',
          bg: 'bg-red-50',
          borderColor: 'border-red-200',
          icon: <ShieldAlert className="w-10 h-10 text-red-600" />
        };
      case 'SUSPICIOUS':
        return {
          label: t('suspicious', '🟠 Suspicious'),
          color: 'text-orange-600',
          bg: 'bg-orange-50',
          borderColor: 'border-orange-200',
          icon: <AlertCircle className="w-10 h-10 text-orange-600" />
        };
      case 'LOW_RISK':
        return {
          label: t('beCareful', '🟡 Be Careful'),
          color: 'text-yellow-600',
          bg: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          icon: <AlertCircle className="w-10 h-10 text-yellow-600" />
        };
      case 'SAFE':
        return {
          label: t('looksSafe', '🟢 Looks Safe'),
          color: 'text-green-600',
          bg: 'bg-green-50',
          borderColor: 'border-green-200',
          icon: <ShieldCheck className="w-10 h-10 text-green-600" />
        };
      default:
        return {
          label: t('couldNotConfirm', '⚪ Could Not Confirm'),
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          borderColor: 'border-gray-200',
          icon: <AlertCircle className="w-10 h-10 text-gray-600" />
        };
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        {t('goBack', 'Go Back')}
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-blue-50 p-3 rounded-xl">
            <QrCode className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('checkQR', 'Check a QR Code')}</h1>
            <p className="text-gray-600">{t('checkQRDescText', 'Scan a QR code before making a payment.')}</p>
          </div>
        </div>

        {!result ? (
          <div className="space-y-6">
            <div id="reader" className={`w-full overflow-hidden rounded-xl ${scanMode === 'CAMERA' ? 'block' : 'hidden'}`}></div>
            
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center p-8 text-blue-600">
                <RefreshCw className="w-8 h-8 animate-spin" />
              </div>
            )}

            {!loading && scanMode !== 'CAMERA' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={startCamera}
                  className="bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold py-6 rounded-xl flex flex-col items-center justify-center gap-3 transition-colors"
                >
                  <Camera className="w-8 h-8" />
                  {t('scanWithCamera', 'SCAN WITH CAMERA')}
                </button>
                
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold py-6 rounded-xl flex flex-col items-center justify-center gap-3 transition-colors"
                >
                  <ImageIcon className="w-8 h-8" />
                  {t('uploadQrImage', 'UPLOAD QR IMAGE')}
                </button>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
              </div>
            )}
            
            {scanMode === 'CAMERA' && (
              <button
                onClick={stopCamera}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-3 rounded-xl transition-colors"
              >
                {t('cancel', 'Cancel Camera')}
              </button>
            )}

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl mt-6 text-yellow-800 font-medium">
              ⚠️ {t('neverEnterUpiPin', 'Never enter your UPI PIN just to receive money. PIN is only for sending money.')}
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            {/* Result UI */}
            <div className={`p-6 rounded-xl border ${getSimpleVerdict(result.verdict).bg} ${getSimpleVerdict(result.verdict).borderColor}`}>
              <div className="flex flex-col items-center text-center gap-3">
                {getSimpleVerdict(result.verdict).icon}
                <h2 className={`text-3xl font-bold ${getSimpleVerdict(result.verdict).color}`}>
                  {getSimpleVerdict(result.verdict).label}
                </h2>
              </div>
              
              <div className="mt-4 p-3 bg-white/60 rounded-lg text-sm text-gray-800 break-all font-mono">
                {t('destination', 'Destination:')} {result.target}
              </div>
            </div>

            {/* Why we found this */}
            {result.verdict !== 'SAFE' && result.recommendations.length > 0 && (
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{t('whyWarning', 'Why we are warning you')}</h3>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actionable recommendations */}
            {result.verdict !== 'SAFE' && (
              <div className="bg-red-50 rounded-xl p-6 border border-red-100">
                <h3 className="text-lg font-bold text-red-900 mb-3">{t('whatToDo', 'What you should do')}</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-red-800">
                    <span>❌</span> <span>{t('noOtp', 'Do not share your OTP.')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-red-800">
                    <span>❌</span> <span>{t('noMoney', 'Do not send money.')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-red-800">
                    <span>❌</span> <span>{t('noPin', 'Do not enter your UPI PIN.')}</span>
                  </li>
                </ul>
              </div>
            )}

            <button
              onClick={reset}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-4 rounded-xl transition-colors mt-6"
            >
              {t('scanAnotherQr', 'Scan Another QR Code')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
