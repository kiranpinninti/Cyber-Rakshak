import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSquareWarning, AlertCircle, RefreshCw, ArrowLeft, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { scanAPI } from '../services/api';
import type { ScanResult } from '../types';

export function CheckMessage() {
  const { t } = useTranslation();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await scanAPI.scanMessage(message);
      setResult(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || t('scanFailed', 'Analysis failed. Please try again later.'));
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setMessage('');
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
            <MessageSquareWarning className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('checkMessage', 'Check a Message')}</h1>
            <p className="text-gray-600">{t('checkMessageDescText', 'Paste the suspicious message below. We will look for common scam signs.')}</p>
          </div>
        </div>

        {!result ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <textarea
                required
                rows={6}
                placeholder={t('pasteMessage', 'Paste message here...')}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-4 text-lg rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
            >
              {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
              {t('checkMessageBtn', 'CHECK MESSAGE')}
            </button>
          </form>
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
                    <span>❌</span> <span>{t('noOtp', 'Do not share your OTP.')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-red-800">
                    <span>❌</span> <span>{t('noClickLinks', 'Do not click on links in this message.')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-red-800">
                    <span>❌</span> <span>{t('noCallNumbers', 'Do not call unknown numbers provided.')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-green-800 mt-4">
                    <span>✅</span> <span>{t('blockSender', 'Block the sender and delete the message.')}</span>
                  </li>
                </ul>
              </div>
            )}

            <button
              onClick={reset}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-4 rounded-xl transition-colors mt-6"
            >
              {t('checkAnotherMessage', 'Check Another Message')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
