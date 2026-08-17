import React, { useState } from 'react';
import { Shield, AlertCircle, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { authAPI } from '../services/api';
import type { User } from '../types';

interface LoginProps {
  onSuccess: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onSuccess }) => {
  const { t } = useTranslation();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    } catch (err: any) {
      const backendMessage = err?.response?.data?.message;
      if (backendMessage) {
        if (backendMessage.includes('already exists')) {
          setError(t('auth.usernameExists', 'An account with this username or email already exists.'));
        } else if (err.response.status === 401 || backendMessage === 'Invalid credentials') {
          setError(t('auth.invalidCredentials', 'Login details are incorrect. Please check your username and password.'));
        } else if (backendMessage !== 'Server Error') {
           setError(backendMessage);
        } else if (isRegister) {
          setError(t('auth.registrationFailed', 'Registration failed. Please try again.'));
        } else {
          setError(t('auth.loginFailed', 'Authentication failed. Please check credentials.'));
        }
      } else if (err?.message === 'Network Error') {
        setError(t('auth.networkError', 'Unable to connect to Cyber Rakshak. Please make sure the server is running.'));
      } else if (isRegister) {
        setError(`DEBUG REG ERR: ${err.message} | URL: ${err.config?.url} | STATUS: ${err.response?.status} | DATA: ${JSON.stringify(err.response?.data)}`);
      } else {
        setError(`DEBUG LOGIN ERR: ${err.message} | URL: ${err.config?.url} | STATUS: ${err.response?.status} | DATA: ${JSON.stringify(err.response?.data)}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-600 mb-4">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {isRegister ? t('createAccount', 'Create Account') : t('welcomeBack', 'Welcome Back')}
          </h2>
          <p className="text-gray-500">
            {isRegister 
              ? t('registerSubtitle', 'Join Cyber Rakshak to check links and report fraud safely.')
              : t('loginSubtitle', 'Sign in to access your Cyber Rakshak dashboard.')}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          {isRegister && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('fullName', 'Full Name')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('username', 'Username')}
                </label>
                <input
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isRegister ? t('email', 'Email Address') : t('usernameOrEmail', 'Username / Email')}
            </label>
            <input
              type={isRegister ? 'email' : 'text'}
              required
              autoComplete="off"
              placeholder={isRegister ? t('enterEmailPlaceholder', 'Enter your email address') : t('enterUsernameEmailPlaceholder', 'Enter your username or email')}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">
                {t('password', 'Password')}
              </label>
              {!isRegister && (
                <button type="button" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  {t('forgotPassword', 'Forgot Password?')}
                </button>
              )}
            </div>
            <input
              type="password"
              required
              autoComplete="new-password"
              placeholder={t('enterPasswordPlaceholder', 'Enter your password')}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
          >
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            {isRegister ? t('registerBtn', 'Create Account') : t('loginBtn', 'LOGIN')}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          {isRegister ? (
            <p className="text-gray-600">
              {t('haveAccount', 'Already have an account?')}
              <button
                onClick={() => { setIsRegister(false); setError(null); }}
                className="ml-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                {t('loginHere', 'Login')}
              </button>
            </p>
          ) : (
            <p className="text-gray-600">
              {t('noAccount', "Don't have an account?")}
              <button
                onClick={() => { setIsRegister(true); setError(null); }}
                className="ml-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                {t('createAccountBtn', 'Create Account')}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
