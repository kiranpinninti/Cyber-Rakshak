import { useTranslation } from 'react-i18next';
import { PhoneCall, Building2, ShieldAlert, FolderOpen, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmergencyHelp() {
  const { t } = useTranslation();

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        {t('goBack', 'Go Back')}
      </Link>

      <div className="bg-red-600 rounded-2xl shadow-xl overflow-hidden text-white">
        
        {/* Header Section */}
        <div className="p-8 text-center border-b border-red-500">
          <div className="flex justify-center mb-4">
            <ShieldAlert className="w-20 h-20 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            🚨 {t('lostMoneyTitle', 'Lost Money to Online Fraud?')}
          </h1>
          <p className="text-2xl md:text-3xl font-bold bg-white text-red-600 inline-block px-6 py-2 rounded-xl">
            {t('actQuickly', 'Act quickly.')}
          </p>
        </div>

        <div className="bg-white text-gray-900 p-6 md:p-10 space-y-10">
          
          {/* Step 1 */}
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 md:p-8 transform transition hover:scale-[1.02]">
            <h2 className="text-2xl font-bold text-red-800 mb-6 flex items-center gap-3">
              <span className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0">1</span>
              {t('step1Call', 'Call 1930')}
            </h2>
            <div className="text-center">
              <p className="text-gray-700 mb-6 font-medium text-lg">
                {t('step1Desc', 'Call the National Cybercrime Helpline immediately.')}
              </p>
              <a 
                href="tel:1930"
                className="inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-black text-3xl py-6 px-12 rounded-2xl shadow-lg w-full md:w-auto"
              >
                <PhoneCall className="w-10 h-10 animate-bounce" />
                CALL 1930
              </a>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-3">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0">2</span>
              {t('step2Bank', 'Contact Your Bank')}
            </h2>
            <div className="flex gap-4">
              <Building2 className="w-12 h-12 text-blue-600 shrink-0" />
              <p className="text-lg text-gray-700 font-medium pt-1">
                {t('step2BankDesc', 'Immediately contact your bank or payment provider through their official contact channels to freeze your account or block the transaction.')}
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="bg-gray-800 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0">3</span>
              {t('step3Report', 'Report the Fraud')}
            </h2>
            <div className="flex gap-4">
              <ShieldAlert className="w-12 h-12 text-gray-600 shrink-0" />
              <div className="pt-1">
                <p className="text-lg text-gray-700 font-medium mb-4">
                  {t('step3ReportDesc', 'File an official complaint on the Government of India National Cybercrime Reporting Portal.')}
                </p>
                <a 
                  href="https://cybercrime.gov.in" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-xl text-lg w-full md:w-auto justify-center"
                >
                  cybercrime.gov.in
                </a>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-yellow-900 mb-4 flex items-center gap-3">
              <span className="bg-yellow-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0">4</span>
              {t('step4Evidence', 'Save Evidence')}
            </h2>
            <div className="flex gap-4">
              <FolderOpen className="w-12 h-12 text-yellow-600 shrink-0" />
              <div className="pt-1">
                <p className="text-lg text-gray-800 font-bold mb-4">
                  {t('step4EvidenceDesc', 'Keep the following safe:')}
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  <li className="flex items-center gap-2 text-gray-700 font-medium">✅ Transaction details</li>
                  <li className="flex items-center gap-2 text-gray-700 font-medium">✅ Screenshots</li>
                  <li className="flex items-center gap-2 text-gray-700 font-medium">✅ Phone numbers</li>
                  <li className="flex items-center gap-2 text-gray-700 font-medium">✅ Messages & Emails</li>
                  <li className="flex items-center gap-2 text-gray-700 font-medium">✅ Website links</li>
                  <li className="flex items-center gap-2 text-gray-700 font-medium">✅ Payment references</li>
                </ul>
                <div className="bg-white border border-red-200 p-4 rounded-xl">
                  <p className="text-red-700 font-bold text-center">
                    ❌ {t('noSendPins', 'Do NOT send your passwords, OTPs, PINs, or CVV to anyone, not even to the police.')}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
