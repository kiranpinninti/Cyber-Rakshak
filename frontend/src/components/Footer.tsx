import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto border-t border-slate-800">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">{t('appName', 'Cyber Rakshak')}</h3>
            </div>
            <p className="text-sm text-slate-400">
              {t('footerDescription', "India's first rural-focused cyber defense and incident response platform. Protecting citizens from digital fraud.")}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">{t('footer.quickLinks', 'Quick Links')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition">{t('nav.home', 'Home')}</Link></li>
              <li><Link to="/check" className="hover:text-white transition">{t('nav.check', 'Check')}</Link></li>
              <li><Link to="/learn" className="hover:text-white transition">{t('nav.learn', 'Learn')}</Link></li>
              <li><Link to="/help" className="hover:text-white transition">{t('nav.help', 'Help')}</Link></li>
              <li><Link to="/login" className="hover:text-white transition">{t('nav.login', 'Login')}</Link></li>
              <li><Link to="/register" className="hover:text-white transition">{t('nav.register', 'Register')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">{t('footer.contact', 'Contact')}</h4>
            <ul className="space-y-2 text-sm">
              <li>support@cyberrakshak.in</li>
              <li>New Delhi, India</li>
            </ul>
            
            <div className="mt-6 p-4 bg-slate-800 rounded-lg border border-slate-700">
              <h5 className="text-red-400 font-bold mb-1">{t('footer.emergency', 'Emergency')}</h5>
              <p className="text-sm text-gray-300">{t('helpline', 'Cyber Crime Helpline')}: <a href="tel:1930" className="text-white font-bold text-lg hover:underline ml-1">1930</a></p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">{t('legal', 'Legal')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy" className="hover:text-white transition">{t('footer.privacy', 'Privacy Policy')}</Link></li>
              <li><Link to="/terms" className="hover:text-white transition">{t('footer.terms', 'Terms & Conditions')}</Link></li>
              <li><Link to="/disclaimer" className="hover:text-white transition">{t('footer.disclaimer', 'Disclaimer')}</Link></li>
              <li><Link to="/security" className="hover:text-white transition">{t('footer.security', 'Security & Responsible Use')}</Link></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Cyber Rakshak. {t('footer.allRightsReserved', 'All Rights Reserved')}. {t('copyright', 'Not affiliated with Govt of India. For demonstration purposes only.')}
        </div>
      </div>
    </footer>
  );
};
