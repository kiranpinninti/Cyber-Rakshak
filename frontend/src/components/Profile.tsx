import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, User as UserIcon, Mail, AtSign, Globe, Calendar, KeyRound, CheckCircle2, AlertCircle, Edit3 } from 'lucide-react';
import type { User } from '../types';
import { authAPI } from '../services/api';

interface ProfileProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onLogout?: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser }) => {
  const { t, i18n } = useTranslation();

  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Edit profile state
  const [fullName, setFullName] = useState(user.fullName || '');
  const [preferredLang, setPreferredLang] = useState(user.preferredLanguage || i18n.language || 'en');
  const [editLoading, setEditLoading] = useState(false);
  const [editSuccess, setEditSuccess] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
    { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
    { code: 'ml', name: 'മലയാളം (Malayalam)' },
    { code: 'mr', name: 'मराठी (Marathi)' },
    { code: 'bn', name: 'বাংলা (Bengali)' },
    { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' },
    { code: 'or', name: 'ଓଡ଼ିଆ (Odia)' },
    { code: 'as', name: 'অসমীয়া (Assamese)' },
    { code: 'ur', name: 'اردو (Urdu)' },
  ];

  const getLanguageName = (code: string) => {
    const found = languages.find((l) => l.code === code);
    return found ? found.name : code;
  };

  const formatMemberDate = (dateString?: string) => {
    if (!dateString) return '16 August 2026';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return dateString;
      return date.toLocaleDateString(i18n.language === 'en' ? 'en-US' : undefined, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError(null);
    setEditSuccess(false);

    try {
      const updated = await authAPI.updateProfile({
        fullName,
        preferredLanguage: preferredLang,
      });
      onUpdateUser(updated);
      if (preferredLang !== i18n.language) {
        i18n.changeLanguage(preferredLang);
      }
      setEditSuccess(true);
      setTimeout(() => {
        setIsEditing(false);
        setEditSuccess(false);
      }, 1500);
    } catch (err: any) {
      setEditError(err.response?.data?.message || t('account.loadError', 'Failed to load account information.'));
    } finally {
      setEditLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(false);

    if (newPassword !== confirmPassword) {
      setPasswordError(t('account.passwordMismatch', 'New passwords do not match.'));
      return;
    }

    setPasswordLoading(true);
    try {
      await authAPI.changePassword({
        currentPassword,
        newPassword,
      });
      setPasswordSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setIsChangingPassword(false);
        setPasswordSuccess(false);
      }, 1500);
    } catch (err: any) {
      setPasswordError(err.response?.data?.message || t('account.loadError', 'Failed to load account information.'));
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 mb-8 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
          <Shield className="w-9 h-9" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {t('account.title', 'My Account')}
          </h1>
          <p className="text-gray-600 mt-1">
            {t('account.subtitle', 'Your account details')}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-100">
              <UserIcon className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">
                {t('account.personalInformation', 'Personal Information')}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  {t('account.fullName', 'Full Name')}
                </span>
                <p className="text-base font-semibold text-gray-900 bg-gray-50 px-3.5 py-2.5 rounded-lg border border-gray-100">
                  {user.fullName || user.username}
                </p>
              </div>

              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  {t('account.username', 'Username')}
                </span>
                <div className="flex items-center gap-2 text-base font-semibold text-gray-900 bg-gray-50 px-3.5 py-2.5 rounded-lg border border-gray-100">
                  <AtSign className="w-4 h-4 text-gray-400" />
                  <span>{user.username}</span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  {t('account.email', 'Email Address')}
                </span>
                <div className="flex items-center gap-2 text-base font-semibold text-gray-900 bg-gray-50 px-3.5 py-2.5 rounded-lg border border-gray-100">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{user.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preferences & Account Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
          <div>
            {/* Preferences */}
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-100">
              <Globe className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">
                {t('account.preferences', 'Preferences')}
              </h2>
            </div>

            <div className="mb-6">
              <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                {t('account.preferredLanguage', 'Preferred Language')}
              </span>
              <p className="text-base font-semibold text-gray-900 bg-gray-50 px-3.5 py-2.5 rounded-lg border border-gray-100">
                {getLanguageName(user.preferredLanguage || i18n.language)}
              </p>
            </div>

            {/* Account Information */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
              <Shield className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">
                {t('account.accountInformation', 'Account Information')}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  {t('account.accountType', 'Account Type')}
                </span>
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 font-bold px-3.5 py-1.5 rounded-full text-sm border border-blue-100">
                  <span>
                    {user.role === 'ADMIN'
                      ? t('account.administrator', 'Administrator')
                      : t('account.user', 'User')}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  {t('account.memberSince', 'Member Since')}
                </span>
                <div className="flex items-center gap-2 text-base font-semibold text-gray-900 bg-gray-50 px-3.5 py-2.5 rounded-lg border border-gray-100">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>{formatMemberDate(user.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
          {t('actions', 'Actions')}
        </h2>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => {
              setIsEditing(!isEditing);
              setIsChangingPassword(false);
              setFullName(user.fullName || '');
              setPreferredLang(user.preferredLanguage || i18n.language);
            }}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl transition cursor-pointer shadow-sm"
          >
            <Edit3 className="w-4 h-4" />
            <span>{t('account.editProfile', 'Edit Profile')}</span>
          </button>

          <button
            onClick={() => {
              setIsChangingPassword(!isChangingPassword);
              setIsEditing(false);
            }}
            className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>{t('account.changePassword', 'Change Password')}</span>
          </button>
        </div>

        {/* Edit Profile Form */}
        {isEditing && (
          <form onSubmit={handleEditSubmit} className="mt-6 pt-6 border-t border-gray-200 max-w-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {t('account.editProfile', 'Edit Profile')}
            </h3>

            {editSuccess && (
              <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-lg flex items-center gap-2 text-sm font-medium border border-green-200">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                <span>{t('account.profileUpdated', 'Profile updated successfully!')}</span>
              </div>
            )}

            {editError && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 text-sm font-medium border border-red-200">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                <span>{editError}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {t('account.fullName', 'Full Name')}
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {t('account.preferredLanguage', 'Preferred Language')}
                </label>
                <select
                  value={preferredLang}
                  onChange={(e) => setPreferredLang(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer bg-white"
                >
                  {languages.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={editLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg transition disabled:opacity-50"
                >
                  {editLoading ? t('account.loading', 'Loading...') : t('account.save', 'Save')}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-5 py-2.5 rounded-lg transition"
                >
                  {t('account.cancel', 'Cancel')}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Change Password Form */}
        {isChangingPassword && (
          <form onSubmit={handlePasswordSubmit} className="mt-6 pt-6 border-t border-gray-200 max-w-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {t('account.changePassword', 'Change Password')}
            </h3>

            {passwordSuccess && (
              <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-lg flex items-center gap-2 text-sm font-medium border border-green-200">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                <span>{t('account.passwordChanged', 'Password changed successfully!')}</span>
              </div>
            )}

            {passwordError && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 text-sm font-medium border border-red-200">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {t('account.currentPassword', 'Current Password')}
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {t('account.newPassword', 'New Password')}
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {t('account.confirmPassword', 'Confirm Password')}
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg transition disabled:opacity-50"
                >
                  {passwordLoading ? t('account.loading', 'Loading...') : t('account.save', 'Save')}
                </button>
                <button
                  type="button"
                  onClick={() => setIsChangingPassword(false)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-5 py-2.5 rounded-lg transition"
                >
                  {t('account.cancel', 'Cancel')}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
