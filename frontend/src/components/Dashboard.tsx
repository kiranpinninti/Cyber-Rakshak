import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Link2, MessageSquareWarning, MailWarning, QrCode, Image as ImageIcon, KeyRound, Briefcase, Landmark } from 'lucide-react';
import type { User } from '../types';

interface DashboardProps {
  user: User;
}

export function Dashboard({ user }: DashboardProps) {
  const { t } = useTranslation();

  const services = [
    {
      id: 'link',
      title: t('dashboard.checkLink', 'Check a Link'),
      description: t('dashboard.checkLinkDescription', 'Is this website safe?'),
      icon: <Link2 className="w-8 h-8 text-blue-500" />,
      path: '/check/link',
      button: t('dashboard.checkLinkBtn', 'CHECK LINK'),
    },
    {
      id: 'message',
      title: t('dashboard.checkMessage', 'Check a Message'),
      description: t('dashboard.checkMessageDescription', 'Is this SMS or WhatsApp message a scam?'),
      icon: <MessageSquareWarning className="w-8 h-8 text-blue-500" />,
      path: '/check/message',
      button: t('dashboard.checkMessageBtn', 'CHECK MESSAGE'),
    },
    {
      id: 'email',
      title: t('dashboard.checkEmail', 'Check an Email'),
      description: t('dashboard.checkEmailDescription', 'Find suspicious emails and links.'),
      icon: <MailWarning className="w-8 h-8 text-blue-500" />,
      path: '/check/email',
      button: t('dashboard.checkEmailBtn', 'CHECK EMAIL'),
    },
    {
      id: 'qr',
      title: t('dashboard.checkQR', 'Check QR Code'),
      description: t('dashboard.checkQRDescription', 'Check a QR code before paying.'),
      icon: <QrCode className="w-8 h-8 text-blue-500" />,
      path: '/check/qr',
      button: t('dashboard.checkQRBtn', 'SCAN QR'),
    },
    {
      id: 'screenshot',
      title: t('dashboard.checkScreenshot', 'Check a Screenshot'),
      description: t('dashboard.checkScreenshotDescription', 'Upload a screenshot and find scam signs.'),
      icon: <ImageIcon className="w-8 h-8 text-blue-500" />,
      path: '/check/screenshot',
      button: t('dashboard.checkScreenshotBtn', 'CHECK IMAGE'),
    },
    {
      id: 'password',
      title: t('dashboard.checkPassword', 'Check Password'),
      description: t('dashboard.checkPasswordDescription', 'See if your password is strong.'),
      icon: <KeyRound className="w-8 h-8 text-blue-500" />,
      path: '/check/password',
      button: t('dashboard.checkPasswordBtn', 'CHECK PASSWORD'),
    },
    {
      id: 'job',
      title: t('dashboard.checkJob', 'Check Job Offer'),
      description: t('dashboard.checkJobDescription', 'Find signs of fake job offers.'),
      icon: <Briefcase className="w-8 h-8 text-blue-500" />,
      path: '/check/job',
      button: t('dashboard.checkJobBtn', 'CHECK JOB'),
    },
    {
      id: 'loan',
      title: t('dashboard.checkLoan', 'Check Loan Offer'),
      description: t('dashboard.checkLoanDescription', 'Check suspicious loan messages and websites.'),
      icon: <Landmark className="w-8 h-8 text-blue-500" />,
      path: '/check/loan',
      button: t('dashboard.checkLoanBtn', 'CHECK LOAN'),
    },
  ];

  const displayName = user.fullName || user.username;

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto py-4">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            {t('dashboard.hello', 'Hello, {{name}} 👋', { name: displayName, username: displayName })}
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            {t('dashboard.whatToCheck', 'What do you want to check today?')}
          </p>
        </div>
        <Link to="/emergency-help" className="shrink-0 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex flex-col items-center hover:bg-red-100 transition-colors">
          <span className="font-bold">{t('dashboard.emergency', '🚨 Emergency?')}</span>
          <span className="text-sm font-medium">{t('dashboard.call1930', 'Call 1930')}</span>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-50 p-3 rounded-xl">
                {service.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            </div>
            
            <div className="mt-auto pt-4">
              <Link
                to={service.path}
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center font-bold py-3 rounded-xl transition-colors"
              >
                {service.button}
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <Link to="/assistant" className="bg-blue-600 text-white rounded-2xl p-6 shadow-sm hover:bg-blue-700 transition-colors flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-1">🤖 {t('aiAssistantTitle', 'Cyber Rakshak Assistant')}</h3>
            <p className="text-blue-100 text-sm">{t('aiAssistantDesc', 'Ask any cyber safety question')}</p>
          </div>
        </Link>
        <Link to="/report-fraud" className="bg-orange-500 text-white rounded-2xl p-6 shadow-sm hover:bg-orange-600 transition-colors flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-1">📝 {t('reportFraudTitle', 'Report Online Fraud')}</h3>
            <p className="text-orange-100 text-sm">{t('reportFraudDesc', 'File a report & get guidance')}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
