import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Link as LinkIcon, MessageSquare, QrCode, KeyRound, BookOpen, AlertOctagon } from 'lucide-react';

export const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white rounded-2xl p-8 md:p-12 text-center shadow-lg">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          {t('homeHeroTitle', 'Stay Safe From Online Fraud')}
        </h1>
        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          {t('homeHeroSub', 'Check suspicious links, messages and QR codes before you trust them.')}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link to="/check" className="bg-white text-blue-700 hover:bg-gray-50 font-bold py-3 px-8 rounded-lg w-full sm:w-auto flex items-center justify-center gap-2 transition-colors text-lg shadow-sm">
            <Search className="w-5 h-5" />
            {t('btnCheckSomething', 'Check Something')}
          </Link>
          <Link to="/register" className="bg-blue-800 text-white hover:bg-blue-900 font-bold py-3 px-8 rounded-lg w-full sm:w-auto flex items-center justify-center gap-2 transition-colors text-lg shadow-sm border border-blue-500">
            📝 {t('btnCreateAccount', 'Create Account')}
          </Link>
        </div>

        <div className="mt-10 inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-bold border border-red-400 shadow-sm">
          {t('homeEmergencyLine', 'Emergency Cyber Crime Helpline: 1930')}
        </div>
      </section>

      {/* What Cyber Rakshak Can Do */}
      <section className="px-2">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
          {t('homeFeaturesTitle', 'What Cyber Rakshak Can Do')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<LinkIcon className="w-8 h-8 text-blue-600" />}
            title={t('featCheckLink', 'Check a Link')}
            desc={t('featCheckLinkDesc', 'Check whether a website or link looks safe.')}
            to="/check/link"
          />
          <FeatureCard 
            icon={<MessageSquare className="w-8 h-8 text-purple-600" />}
            title={t('featCheckMsg', 'Check a Message')}
            desc={t('featCheckMsgDesc', 'Find warning signs in suspicious SMS, WhatsApp or email messages.')}
            to="/check/message"
          />
          <FeatureCard 
            icon={<QrCode className="w-8 h-8 text-indigo-600" />}
            title={t('featCheckQR', 'Check a QR Code')}
            desc={t('featCheckQRDesc', 'Scan a QR code before making a payment.')}
            to="/check/qr"
          />
          <FeatureCard 
            icon={<KeyRound className="w-8 h-8 text-amber-600" />}
            title={t('featCheckPass', 'Check a Password')}
            desc={t('featCheckPassDesc', 'Check password strength privately on your device.')}
            to="/check/password"
          />
          <FeatureCard 
            icon={<BookOpen className="w-8 h-8 text-emerald-600" />}
            title={t('featLearn', 'Learn Cyber Safety')}
            desc={t('featLearnDesc', 'Learn simple ways to stay safe online.')}
            to="/learn"
          />
          <FeatureCard 
            icon={<AlertOctagon className="w-8 h-8 text-red-600" />}
            title={t('featReport', 'Report Fraud')}
            desc={t('featReportDesc', 'Get guidance on what to do after a cyber fraud.')}
            to="/report-fraud"
          />
        </div>
      </section>
    </div>
  );
};

function FeatureCard({ icon, title, desc, to }: { icon: React.ReactNode, title: string, desc: string, to: string }) {
  return (
    <Link to={to} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow flex flex-col h-full group">
      <div className="bg-gray-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-6 flex-1">{desc}</p>
      <div className="text-blue-600 font-medium inline-flex items-center gap-1 group-hover:text-blue-700 mt-auto">
        {to.startsWith('/check') ? 'Check Now' : 'Open'} →
      </div>
    </Link>
  );
}
