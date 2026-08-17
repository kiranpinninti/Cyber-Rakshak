import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, Link as LinkIcon, MessageSquare, Mail, QrCode, Image as ImageIcon, Briefcase, IndianRupee, KeyRound } from 'lucide-react';

export const CheckOverview = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-8 pb-12">
      <section className="text-center max-w-3xl mx-auto pt-4 pb-4">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
            <Search className="w-8 h-8" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {t('checkPageTitle', 'Check Before You Trust')}
        </h1>
        <p className="text-lg text-gray-600">
          {t('checkPageSub', 'Not sure whether something is safe? Check it here.')}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ServiceCard 
          icon={<LinkIcon className="w-6 h-6 text-blue-600" />}
          title={t('checkLink', 'Check a Link')}
          desc={t('checkLinkDesc', 'Check if a website link is dangerous.')}
          to="/check/link"
        />
        <ServiceCard 
          icon={<MessageSquare className="w-6 h-6 text-purple-600" />}
          title={t('checkMsg', 'Check a Message')}
          desc={t('checkMsgDesc', 'Find out if an SMS or WhatsApp message is a scam.')}
          to="/check/message"
        />
        <ServiceCard 
          icon={<Mail className="w-6 h-6 text-indigo-600" />}
          title={t('checkEmail', 'Check an Email')}
          desc={t('checkEmailDesc', 'Check if an email is trying to trick you.')}
          to="/check/email"
        />
        <ServiceCard 
          icon={<QrCode className="w-6 h-6 text-emerald-600" />}
          title={t('checkQR', 'Check a QR Code')}
          desc={t('checkQRDesc', 'Scan a QR code to see where it goes.')}
          to="/check/qr"
        />
        <ServiceCard 
          icon={<ImageIcon className="w-6 h-6 text-rose-600" />}
          title={t('checkScreenshot', 'Check a Screenshot')}
          desc={t('checkScreenshotDesc', 'Upload an image of a suspicious chat or offer.')}
          to="/check/screenshot"
        />
        <ServiceCard 
          icon={<Briefcase className="w-6 h-6 text-amber-600" />}
          title={t('checkJob', 'Check a Job Offer')}
          desc={t('checkJobDesc', 'Verify if a job offer is real or fake.')}
          to="/check/job"
        />
        <ServiceCard 
          icon={<IndianRupee className="w-6 h-6 text-green-600" />}
          title={t('checkLoan', 'Check a Loan Offer')}
          desc={t('checkLoanDesc', 'Check if a loan app or offer is safe.')}
          to="/check/loan"
        />
        <ServiceCard 
          icon={<KeyRound className="w-6 h-6 text-slate-600" />}
          title={t('checkPass', 'Check a Password')}
          desc={t('checkPassDesc', 'Check how strong your password is.')}
          to="/check/password"
        />
      </div>
    </div>
  );
};

function ServiceCard({ icon, title, desc, to }: { icon: React.ReactNode, title: string, desc: string, to: string }) {
  const { t } = useTranslation();
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all flex flex-col h-full group">
      <div className="flex items-center gap-3 mb-3">
        <div className="bg-gray-50 p-2.5 rounded-lg group-hover:bg-blue-50 transition-colors">
          {icon}
        </div>
        <h3 className="font-bold text-gray-900 text-lg leading-tight">{title}</h3>
      </div>
      <p className="text-gray-600 text-sm mb-5 flex-1">{desc}</p>
      <Link to={to} className="w-full text-center bg-gray-50 hover:bg-blue-50 text-blue-600 font-semibold py-2.5 rounded-lg border border-gray-200 hover:border-blue-200 transition-colors mt-auto">
        {t('btnCheckNow', 'Check Now')}
      </Link>
    </div>
  );
}
