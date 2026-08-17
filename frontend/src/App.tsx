import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { Login } from './components/Login';
import { CheckPassword } from './components/CheckPassword';
import { CheckLink } from './components/CheckLink';
import { CheckMessage } from './components/CheckMessage';
import { CheckQR } from './components/CheckQR';
import { CheckEmail } from './components/CheckEmail';
import { CheckJob } from './components/CheckJob';
import { CheckLoan } from './components/CheckLoan';
import { CheckScreenshot } from './components/CheckScreenshot';
import { CyberRakshakAssistant } from './components/CyberRakshakAssistant';
import { ReportFraud } from './components/ReportFraud';
import { Profile } from './components/Profile';
// import { EmergencyHelp } from './components/EmergencyHelp';
import { authAPI } from './services/api';
import type { User } from './types';
import './i18n';

import { Home } from './components/Home';
import { CheckOverview } from './components/CheckOverview';
import { Learn } from './components/Learn';
import { Help } from './components/Help';
import { useTranslation } from 'react-i18next';
import { LogIn, UserPlus } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

const AuthRequired = ({ user, children }: { user: User | null, children: React.ReactNode }) => {
  const { t } = useTranslation();
  if (user) return <>{children}</>;
  
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-2xl mx-auto">
      <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mb-6">
        <LogIn className="w-10 h-10 text-blue-600" />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('authRequiredTitle', 'Please login to use this service.')}</h2>
      <p className="text-gray-600 text-lg mb-8">{t('authRequiredDesc', 'Create a free account or login to access advanced cyber safety tools and keep your scan history secure.')}</p>
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <RouterLink to="/login" className="bg-blue-600 text-white hover:bg-blue-700 font-bold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition-colors text-lg">
          <LogIn className="w-5 h-5" />
          {t('login', 'Login')}
        </RouterLink>
        <RouterLink to="/register" className="bg-white text-blue-700 hover:bg-gray-50 border border-blue-200 font-bold py-3 px-8 rounded-lg flex items-center justify-center gap-2 transition-colors text-lg shadow-sm">
          <UserPlus className="w-5 h-5" />
          {t('btnCreateAccount', 'Create Account')}
        </RouterLink>
      </div>
    </div>
  );
};

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('cyber_rakshak_token');
      if (token) {
        try {
          const profile = await authAPI.getProfile();
          setUser(profile);
        } catch {
          localStorage.removeItem('cyber_rakshak_token');
        }
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('cyber_rakshak_token');
    sessionStorage.clear();
    setUser(null);
  };

  if (loading) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans relative overflow-x-hidden">
      <Header
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/check" element={<CheckOverview />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/help" element={<Help />} />
          <Route path="/login" element={!user ? <Login onSuccess={(newUser) => setUser(newUser)} /> : <Navigate to="/dashboard" replace />} />
          <Route path="/register" element={!user ? <Login onSuccess={(newUser) => setUser(newUser)} /> : <Navigate to="/dashboard" replace />} />
          <Route path="/emergency-help" element={<Help />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={<AuthRequired user={user}>{user && <Dashboard user={user} />}</AuthRequired>} />
          <Route path="/profile" element={user ? <Profile user={user} onUpdateUser={(u) => setUser(u)} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
          <Route path="/account" element={<Navigate to="/profile" replace />} />
          <Route path="/check/link" element={<AuthRequired user={user}><CheckLink /></AuthRequired>} />
          <Route path="/check/message" element={<AuthRequired user={user}><CheckMessage /></AuthRequired>} />
          <Route path="/check/email" element={<AuthRequired user={user}><CheckEmail /></AuthRequired>} />
          <Route path="/check/qr" element={<AuthRequired user={user}><CheckQR /></AuthRequired>} />
          <Route path="/check/screenshot" element={<AuthRequired user={user}><CheckScreenshot /></AuthRequired>} />
          <Route path="/check/password" element={<AuthRequired user={user}><CheckPassword /></AuthRequired>} />
          <Route path="/check/job" element={<AuthRequired user={user}><CheckJob /></AuthRequired>} />
          <Route path="/check/loan" element={<AuthRequired user={user}><CheckLoan /></AuthRequired>} />
          <Route path="/assistant" element={<AuthRequired user={user}><CyberRakshakAssistant /></AuthRequired>} />
          <Route path="/report-fraud" element={<AuthRequired user={user}><ReportFraud /></AuthRequired>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
