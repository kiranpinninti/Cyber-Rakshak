import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, LogIn, UserPlus, Shield, AlertCircle, RefreshCw } from 'lucide-react';
import { authAPI } from '../services/api';
import type { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { t } = useTranslation();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    preferredLanguage: 'en',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      let user: User;
      if (isRegister) {
        user = await authAPI.register(formData);
      } else {
        user = await authAPI.login({
          usernameOrEmail: formData.email || formData.username,
          password: formData.password,
        });
      }

      if (user.token) {
        localStorage.setItem('cyber_rakshak_token', user.token);
      }
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="glass-card max-w-md w-full p-6 sm:p-8 relative border border-slate-700 shadow-2xl animate-scaleIn">
        <button
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute right-4 top-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 mb-3 border border-blue-500/30">
            <Shield className="w-6 h-6 animate-pulse" />
          </div>
          <h3 className="text-xl font-extrabold text-white tracking-tight">
            {isRegister ? t('createAccount', 'Create Cyber Rakshak Account') : t('welcomeBack', 'Sign In to Cyber Rakshak')}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isRegister
              ? t('registerSubtitle', 'Join the community defense shield to save scan history & reports')
              : t('loginSubtitle', 'Access your threat intelligence dashboard and saved reports')}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">{t('fullName', 'Full Name')}</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-xs"
                  placeholder={t('fullName', 'Full Name')}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">{t('username', 'Username')}</label>
                <input
                  type="text"
                  name="username"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-xs"
                  placeholder={t('username', 'Username')}
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {isRegister ? t('email', 'Email Address') : t('usernameOrEmail', 'Username or Email')}
            </label>
            <input
              type={isRegister ? 'email' : 'text'}
              name="email"
              required
              placeholder={isRegister ? 'name@example.com' : t('enterUsernameEmailPlaceholder', 'Enter email or username')}
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">{t('password', 'Password')}</label>
            <input
              type="password"
              name="password"
              required
              placeholder={t('enterPasswordPlaceholder', '••••••••')}
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-xs"
            />
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t('preferredLanguage', 'Preferred Language')}</label>
              <select
                name="preferredLanguage"
                value={formData.preferredLanguage}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-xs"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="ta">தமிழ் (Tamil)</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="ml">മലയാളം (Malayalam)</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="bn">বাংলা (Bengali)</option>
                <option value="gu">ગુજરાતી (Gujarati)</option>
                <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                <option value="or">ଓଡ଼ିଆ (Odia)</option>
                <option value="as">অসমীয়া (Assamese)</option>
                <option value="ur">اردو (Urdu)</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-2.5 text-xs font-bold shadow-lg shadow-blue-500/25 mt-2 cursor-pointer"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : isRegister ? (
              <UserPlus className="w-4 h-4" />
            ) : (
              <LogIn className="w-4 h-4" />
            )}
            <span>{loading ? 'Processing...' : isRegister ? 'Register Account' : 'Sign In'}</span>
          </button>
        </form>

        {/* Toggle Mode */}
        <div className="mt-5 text-center text-xs text-slate-400 border-t border-slate-800 pt-4">
          {isRegister ? (
            <span>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => { setIsRegister(false); setError(null); }}
                className="text-cyan-400 hover:text-cyan-300 font-bold ml-1 cursor-pointer"
              >
                Sign In here
              </button>
            </span>
          ) : (
            <span>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => { setIsRegister(true); setError(null); }}
                className="text-cyan-400 hover:text-cyan-300 font-bold ml-1 cursor-pointer"
              >
                Register now
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
