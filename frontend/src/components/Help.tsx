import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PhoneCall, Search, BookOpen, Bot, AlertTriangle } from 'lucide-react';

export const Help = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-10 pb-12">
      <section className="text-center max-w-3xl mx-auto pt-4">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          {t('helpPageTitle', 'Need Help?')}
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          {t('helpPageSub', 'We are here to help you stay safe online.')}
        </p>
      </section>

      {/* Main 4 Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
        <HelpCard 
          icon={<AlertTriangle className="w-10 h-10 text-red-600" />}
          title={t('helpMoneyLost', 'Money Lost in Cyber Fraud?')}
          desc={t('helpMoneyLostDesc', 'Act quickly if you have lost money.')}
          btnText={t('btnCall1930', 'Call 1930')}
          btnLink="tel:1930"
          btnColor="bg-red-600 hover:bg-red-700"
        />
        
        <HelpCard 
          icon={<Search className="w-10 h-10 text-blue-600" />}
          title={t('helpSuspicious', 'Suspicious Link or Message?')}
          desc={t('helpSuspiciousDesc', 'Check it before clicking or replying.')}
          btnText={t('btnCheckNow', 'Check Now')}
          btnLink="/check"
          btnColor="bg-blue-600 hover:bg-blue-700"
        />
        
        <HelpCard 
          icon={<BookOpen className="w-10 h-10 text-emerald-600" />}
          title={t('helpWantLearn', 'Want to Learn?')}
          desc={t('helpWantLearnDesc', 'Learn simple cyber safety tips.')}
          btnText={t('btnLearnSafety', 'Learn Safety')}
          btnLink="/learn"
          btnColor="bg-emerald-600 hover:bg-emerald-700"
        />
        
        <HelpCard 
          icon={<Bot className="w-10 h-10 text-purple-600" />}
          title={t('helpNeedGuidance', 'Need Guidance?')}
          desc={t('helpNeedGuidanceDesc', 'Ask Cyber Rakshak Assistant.')}
          btnText={t('btnAskAssistant', 'Ask Assistant')}
          btnLink="/assistant"
          btnColor="bg-purple-600 hover:bg-purple-700"
        />
      </div>

      {/* Emergency Section */}
      <section className="max-w-4xl mx-auto w-full mt-8">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-red-700 mb-3 flex items-center gap-2">
              <PhoneCall className="w-6 h-6" />
              {t('emergencyTitle', 'Cyber Fraud Emergency')}
            </h2>
            <p className="text-red-900 text-lg mb-6 font-medium">
              {t('emergencyText', 'If money has been lost through an online fraud, act immediately.')}
            </p>
            <ol className="list-decimal list-inside space-y-3 text-red-800 text-lg">
              <li>{t('emergencyStep1', 'Call 1930')}</li>
              <li>{t('emergencyStep2', 'Contact your bank/payment service')}</li>
              <li>{t('emergencyStep3', 'Save screenshots and transaction details')}</li>
              <li>{t('emergencyStep4', 'Report the incident through the official cybercrime reporting process')}</li>
            </ol>
          </div>
          
          <div className="flex flex-col items-center justify-center w-full md:w-auto">
            <a 
              href="tel:1930" 
              className="bg-red-600 text-white hover:bg-red-700 font-bold text-2xl py-6 px-10 rounded-xl flex flex-col items-center gap-2 shadow-lg transition-transform hover:scale-105"
            >
              <PhoneCall className="w-10 h-10 animate-pulse" />
              ☎ Call 1930
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

function HelpCard({ icon, title, desc, btnText, btnLink, btnColor }: any) {
  const isExternal = btnLink.startsWith('tel:');
  
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all flex flex-col items-center text-center">
      <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 text-lg mb-8 flex-1">{desc}</p>
      
      {isExternal ? (
        <a href={btnLink} className={`w-full text-white font-bold py-4 rounded-xl text-lg transition-colors ${btnColor}`}>
          {btnText}
        </a>
      ) : (
        <Link to={btnLink} className={`w-full text-white font-bold py-4 rounded-xl text-lg transition-colors inline-block ${btnColor}`}>
          {btnText}
        </Link>
      )}
    </div>
  );
}
