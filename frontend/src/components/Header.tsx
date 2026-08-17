import React from 'react';
import { Shield, Globe2, LogIn, LogOut, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import type { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const navLinks = [
    { name: t('nav.home', 'Home'), path: '/' },
    { name: t('nav.check', 'Check'), path: '/check' },
    { name: t('nav.learn', 'Learn'), path: '/learn' },
    { name: t('nav.help', 'Help'), path: '/help' },
  ];
  if (user) {
    navLinks.push({ name: t('nav.myAccount', 'My Account'), path: '/profile' });
  }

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

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                {t('appName', 'Cyber Rakshak')}
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium transition-colors ${
                  location.pathname === link.path ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Tools: Language & User */}
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm">
              <Globe2 className="w-4 h-4 text-blue-600 mr-2" />
              <select
                value={i18n.language}
                onChange={(e) => changeLanguage(e.target.value)}
                aria-label="Select Language"
                className="bg-transparent text-gray-700 font-medium focus:outline-none cursor-pointer pr-4"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>{l.name}</option>
                ))}
              </select>
            </div>

            {/* Auth Buttons */}
            {user ? (
              <div className="hidden lg:flex items-center gap-4 border-l border-gray-200 pl-4">
                <Link
                  to="/dashboard"
                  className={`text-base font-medium transition-colors ${
                    location.pathname === '/dashboard' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {t('nav.dashboard', 'Dashboard')}
                </Link>
                <button
                  onClick={onLogout}
                  className="inline-flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold px-4 py-2 rounded-lg transition border border-red-200 cursor-pointer text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t('nav.logout', 'Logout')}</span>
                </button>
              </div>
            ) : location.pathname !== '/login' && location.pathname !== '/register' ? (
              <div className="hidden lg:flex items-center gap-3 border-l border-gray-200 pl-4">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all cursor-pointer shadow-sm"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{t('nav.login', 'Login')}</span>
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-4 py-2 rounded-lg transition-all cursor-pointer shadow-sm"
                >
                  <span>{t('nav.register', 'Register')}</span>
                </Link>
              </div>
            ) : null}

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full z-50">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg font-medium px-3 py-2 rounded-lg ${
                  location.pathname === link.path ? 'bg-blue-50 text-blue-600 font-bold' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="h-px bg-gray-200 my-1"></div>
            
            {user ? (
              <div className="flex flex-col gap-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-bold px-3 py-2 rounded-lg ${
                    location.pathname === '/dashboard' ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {t('nav.dashboard', 'Dashboard')}
                </Link>
                <button
                  onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 text-red-600 font-bold px-3 py-2 hover:bg-red-50 rounded-lg transition text-left"
                >
                  <LogOut className="w-5 h-5" />
                  <span>{t('nav.logout', 'Logout')}</span>
                </button>
              </div>
            ) : location.pathname !== '/login' && location.pathname !== '/register' ? (
              <div className="flex flex-col gap-2 w-full">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg w-full"
                >
                  <LogIn className="w-5 h-5" />
                  <span>{t('nav.login', 'Login')}</span>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg w-full"
                >
                  <span>{t('nav.register', 'Register')}</span>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </header>
  );
};
