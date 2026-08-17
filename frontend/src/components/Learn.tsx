import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, ShieldAlert, Smartphone, HeadphonesIcon, Briefcase, CreditCard, MessageCircle, Link as LinkIcon, Video } from 'lucide-react';

export const Learn = () => {
  const { t } = useTranslation();

  const articles = [
    {
      id: 'otp',
      icon: <Smartphone className="w-6 h-6 text-orange-500" />,
      title: t('learnOTP', 'OTP Fraud'),
      desc: t('learnOTPDesc', 'Never share an OTP with anyone.'),
      content: t('learnOTPContent', 'An OTP (One Time Password) is like a digital key to your money. Bank officials, police, or customer care will NEVER ask for your OTP. If someone asks for it, they are trying to steal your money.')
    },
    {
      id: 'upi',
      icon: <CreditCard className="w-6 h-6 text-green-500" />,
      title: t('learnUPI', 'UPI Fraud'),
      desc: t('learnUPIDesc', 'You do not need to enter your UPI PIN to receive money.'),
      content: t('learnUPIContent', 'UPI PIN is only used when YOU are sending money. If someone says they are sending you money but asks you to enter your PIN, STOP immediately. You will lose your money.')
    },
    {
      id: 'customercare',
      icon: <HeadphonesIcon className="w-6 h-6 text-blue-500" />,
      title: t('learnCustCare', 'Fake Customer Care'),
      desc: t('learnCustCareDesc', "Use customer-care numbers only from the company's official website or app."),
      content: t('learnCustCareContent', 'Do not search for customer care numbers on Google. Fraudsters place fake numbers there. Always use the official app (like the bank app or delivery app) to find help.')
    },
    {
      id: 'fakejobs',
      icon: <Briefcase className="w-6 h-6 text-amber-600" />,
      title: t('learnFakeJobs', 'Fake Jobs'),
      desc: t('learnFakeJobsDesc', 'Never pay money to get a job.'),
      content: t('learnFakeJobsContent', 'Real companies pay you to work. If a recruiter asks for a "registration fee", "laptop fee", or "training fee", it is 100% a scam.')
    },
    {
      id: 'loanapps',
      icon: <ShieldAlert className="w-6 h-6 text-red-500" />,
      title: t('learnLoan', 'Fake Loan Apps'),
      desc: t('learnLoanDesc', 'Be careful with loan apps asking for upfront fees or unnecessary permissions.'),
      content: t('learnLoanContent', 'Fake loan apps steal your contacts and photos, then blackmail you even if you pay them back. Only take loans from verified banks.')
    },
    {
      id: 'whatsapp',
      icon: <MessageCircle className="w-6 h-6 text-emerald-500" />,
      title: t('learnWhatsApp', 'WhatsApp Scams'),
      desc: t('learnWhatsAppDesc', 'Do not blindly trust urgent messages, links or unknown files.'),
      content: t('learnWhatsAppContent', 'If a friend or relative suddenly asks for money urgently on WhatsApp, call their phone number directly to verify. Their account might be hacked.')
    },
    {
      id: 'phishing',
      icon: <LinkIcon className="w-6 h-6 text-indigo-500" />,
      title: t('learnPhishing', 'Phishing Links'),
      desc: t('learnPhishingDesc', 'Check a link before entering your password or bank details.'),
      content: t('learnPhishingContent', 'Fraudsters send links that look exactly like your bank or social media. Always check the URL carefully. Use Cyber Rakshak to scan the link if you are unsure.')
    },
    {
      id: 'digitalarrest',
      icon: <Video className="w-6 h-6 text-purple-500" />,
      title: t('learnArrest', 'Digital Arrest Scam'),
      desc: t('learnArrestDesc', 'Police and government officials do not ask you to transfer money through video calls.'),
      content: t('learnArrestContent', 'If someone calls claiming to be from CBI, Customs, or Police and threatens you with an "arrest" over video call unless you pay a fine or "verify" your money, disconnect immediately. This is a scam.')
    }
  ];

  return (
    <div className="flex flex-col gap-8 pb-12">
      <section className="text-center max-w-3xl mx-auto pt-4 pb-4">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <BookOpen className="w-8 h-8" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {t('learnPageTitle', 'Learn Cyber Safety')}
        </h1>
        <p className="text-lg text-gray-600">
          {t('learnPageSub', 'Simple tips to protect your money, phone and personal information.')}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};

function ArticleCard({ article }: { article: any }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all flex flex-col h-full">
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gray-50 p-2.5 rounded-lg">
            {article.icon}
          </div>
          <h3 className="font-bold text-gray-900 text-xl">{article.title}</h3>
        </div>
        <p className="text-gray-700 font-medium mb-4 text-lg border-l-4 border-blue-500 pl-3">
          {article.desc}
        </p>
        
        {expanded && (
          <div className="bg-gray-50 p-4 rounded-lg text-gray-700 mt-2 text-base leading-relaxed animate-in fade-in slide-in-from-top-2">
            {article.content}
          </div>
        )}
        
        <button 
          onClick={() => setExpanded(!expanded)}
          className="mt-auto pt-4 text-blue-600 font-bold self-start hover:text-blue-800 transition-colors flex items-center gap-1"
        >
          {expanded ? t('btnShowLess', 'Show Less') : t('btnReadMore', 'Read More')}
        </button>
      </div>
    </div>
  );
}
