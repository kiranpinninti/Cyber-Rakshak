import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Image as ImageIcon, AlertCircle, RefreshCw, ArrowLeft, ShieldAlert, ShieldCheck, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import Tesseract from 'tesseract.js';
import { scanAPI } from '../services/api';
import type { ScanResult } from '../types';

export function CheckScreenshot() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError(t('invalidImageType', 'Please upload a valid JPG, PNG, or WEBP image.'));
      return;
    }

    // Validate size (e.g. max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError(t('imageTooLarge', 'Image is too large. Maximum size is 5MB.'));
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setProgressText(t('extractingText', 'Extracting text...'));

    try {
      // 1. OCR processing locally
      const { data: { text } } = await Tesseract.recognize(file, 'eng', {
        logger: m => {
          if (m.status === 'recognizing text') {
            setProgressText(`${t('extractingText', 'Extracting text...')} (${Math.round(m.progress * 100)}%)`);
          }
        }
      });

      if (!text.trim()) {
        setError(t('noTextFound', 'We could not find any readable text in this screenshot.'));
        setLoading(false);
        return;
      }

      // 2. Send extracted text to backend
      setProgressText(t('analyzing', 'Analyzing...'));
      const data = await scanAPI.scanScreenshot(text);
      setResult(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || t('scanFailed', 'Analysis failed. Please try again later.'));
    } finally {
      setLoading(false);
      setProgressText('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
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
            <ImageIcon className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('checkScreenshot', 'Check a Screenshot')}</h1>
            <p className="text-gray-600">{t('checkScreenshotDescText', 'Upload a screenshot of a suspicious message, payment request or offer.')}</p>
          </div>
        </div>

        {!result ? (
          <div className="space-y-6">
            
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {loading ? (
              <div className="flex flex-col items-center justify-center p-12 text-blue-600 gap-4">
                <RefreshCw className="w-10 h-10 animate-spin" />
                <p className="font-bold text-lg">{progressText}</p>
              </div>
            ) : (
              <div 
                className="border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center justify-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="bg-blue-100 p-4 rounded-full text-blue-600">
                  <Upload className="w-8 h-8" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900 mb-1">{t('clickToUpload', 'Click to upload image')}</p>
                  <p className="text-sm text-gray-500">JPG, PNG, or WEBP (Max 5MB)</p>
                </div>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
              </div>
            )}
            
            <div className="p-4 bg-green-50 text-green-800 border border-green-200 rounded-xl mt-6 text-sm font-medium">
              🔒 {t('privacyNoticeScreenshot', 'Your Privacy: The image is analyzed locally on your device to extract text. Only the text is sent securely for analysis. We do not save your image.')}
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
                    <span>❌</span> <span>{t('noMoney', 'Do not send money.')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-red-800">
                    <span>❌</span> <span>{t('noOtp', 'Do not share OTP.')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-green-800 mt-4">
                    <span>✅</span> <span>{t('verifyOfficial', 'Verify through the official source.')}</span>
                  </li>
                </ul>
              </div>
            )}

            <button
              onClick={reset}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-4 rounded-xl transition-colors mt-6"
            >
              {t('checkAnotherScreenshot', 'Check Another Screenshot')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
