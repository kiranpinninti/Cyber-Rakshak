import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldAlert, ShieldCheck, KeyRound, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import zxcvbn from 'zxcvbn';

export function CheckPassword() {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<any>(null);

  // Clear password when leaving the component as requested
  useEffect(() => {
    return () => {
      setPassword('');
      setScore(0);
      setFeedback(null);
    };
  }, []);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPassword(val);
    
    if (val.length > 0) {
      const result = zxcvbn(val);
      setScore(result.score);
      setFeedback(result.feedback);
    } else {
      setScore(0);
      setFeedback(null);
    }
  };

  const getScoreDetails = () => {
    if (password.length === 0) return null;
    
    switch (score) {
      case 0:
      case 1:
        return {
          label: t('dangerous', '🔴 Dangerous'),
          color: 'text-red-600',
          bg: 'bg-red-50',
          borderColor: 'border-red-200',
          message: t('passWeak', 'This password is very easy to guess. Do not use it.'),
          icon: <ShieldAlert className="w-8 h-8 text-red-600" />
        };
      case 2:
        return {
          label: t('suspicious', '🟠 Suspicious'),
          color: 'text-orange-600',
          bg: 'bg-orange-50',
          borderColor: 'border-orange-200',
          message: t('passFair', 'This password is weak. Please make it longer.'),
          icon: <ShieldAlert className="w-8 h-8 text-orange-600" />
        };
      case 3:
        return {
          label: t('beCareful', '🟡 Be Careful'),
          color: 'text-yellow-600',
          bg: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          message: t('passGood', 'This password is okay, but could be stronger.'),
          icon: <ShieldCheck className="w-8 h-8 text-yellow-600" />
        };
      case 4:
        return {
          label: t('looksSafe', '🟢 Looks Safe'),
          color: 'text-green-600',
          bg: 'bg-green-50',
          borderColor: 'border-green-200',
          message: t('passStrong', 'This is a strong password!'),
          icon: <ShieldCheck className="w-8 h-8 text-green-600" />
        };
      default:
        return null;
    }
  };

  const details = getScoreDetails();

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        {t('goBack', 'Go Back')}
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-blue-50 p-3 rounded-xl">
            <KeyRound className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('checkPassword', 'Check Password')}</h1>
            <p className="text-gray-600">{t('checkPasswordDesc2', 'Type a password to see how strong it is. We do not save or share this.')}</p>
          </div>
        </div>

        <div className="p-4 bg-green-50 text-green-800 border border-green-200 rounded-xl mb-6 text-sm font-medium">
          🔒 {t('privacyNotice', 'Your Privacy: We do not save this password or send it to anyone. It is checked locally on your device.')}
        </div>

        <div className="mb-6">
          <input
            type="text"
            value={password}
            onChange={handlePasswordChange}
            placeholder={t('enterPassword', 'Enter password here...')}
            className="w-full px-4 py-4 text-lg rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {details && (
          <div className={`p-6 rounded-xl border ${details.bg} ${details.borderColor}`}>
            <div className="flex items-center gap-4 mb-3">
              {details.icon}
              <h2 className={`text-xl font-bold ${details.color}`}>{details.label}</h2>
            </div>
            <p className="text-gray-800 font-medium mb-2">{details.message}</p>
            
            {feedback?.warning && (
              <p className="text-red-600 text-sm font-medium mt-2">⚠️ {feedback.warning}</p>
            )}
            
            {feedback?.suggestions?.length > 0 && (
              <ul className="list-disc pl-5 mt-3 space-y-1 text-gray-700 text-sm">
                {feedback.suggestions.map((s: string, i: number) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
