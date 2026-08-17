import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, ShieldAlert, Upload, ArrowLeft, RefreshCw, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { reportAPI } from '../services/api';

const fraudTypes = [
  'UPI Fraud',
  'Bank Fraud',
  'Fake Job',
  'Fake Loan',
  'Fake Shopping',
  'OTP Scam',
  'WhatsApp/Social Media Scam',
  'Investment Scam',
  'Digital Arrest Scam',
  'Other'
];

interface Report {
  reportId: string;
  fraudType: string;
  status: string;
  createdAt: string;
  incidentDate: string;
}

export function ReportFraud() {
  const { t } = useTranslation();
  
  const [activeTab, setActiveTab] = useState<'NEW' | 'HISTORY'>('NEW');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<any>(null);
  
  // Form State
  const [fraudType, setFraudType] = useState('');
  const [description, setDescription] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [amountLost, setAmountLost] = useState('');
  const [stateLocation, setStateLocation] = useState('');
  
  // History State
  const [history, setHistory] = useState<Report[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchHistory = async () => {
    setHistoryLoading(true);
    try {
      const res = await reportAPI.getMyReports();
      setHistory(res.data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'HISTORY') {
      fetchHistory();
    }
  }, [activeTab]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      setError(t('invalidFileType', 'Please upload a valid JPG, PNG, WEBP, or PDF.'));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError(t('fileTooLarge', 'File is too large. Maximum size is 5MB.'));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fraudType || !description || !incidentDate || !stateLocation) {
      setError(t('fillRequired', 'Please fill all required fields.'));
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await reportAPI.createReport({
        fraudType,
        description,
        incidentDate,
        amountLost: amountLost ? Number(amountLost) : 0,
        stateLocation
      });
      setSuccess(res.data);
      // Reset form
      setFraudType('');
      setDescription('');
      setIncidentDate('');
      setAmountLost('');
      setStateLocation('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      setError(err?.response?.data?.message || t('reportFailed', 'Failed to submit report. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        {t('goBack', 'Go Back')}
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('NEW')}
            className={`flex-1 py-4 text-center font-bold text-lg transition-colors ${activeTab === 'NEW' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            {t('reportFraudTitle', 'Report Online Fraud')}
          </button>
          <button
            onClick={() => setActiveTab('HISTORY')}
            className={`flex-1 py-4 text-center font-bold text-lg transition-colors ${activeTab === 'HISTORY' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            {t('myReports', 'My Reports')}
          </button>
        </div>

        <div className="p-6 md:p-8">
          {activeTab === 'NEW' ? (
            <>
              {!success ? (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="bg-red-50 p-3 rounded-xl">
                      <ShieldAlert className="w-8 h-8 text-red-600" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">{t('reportFraudTitle', 'Report Online Fraud')}</h1>
                      <p className="text-gray-600">{t('reportFraudDesc', 'Tell us what happened. We will help you understand what to do next.')}</p>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl text-yellow-800 flex gap-3 text-sm font-medium">
                    <ShieldAlert className="w-5 h-5 flex-shrink-0 text-yellow-600" />
                    <p>{t('doNotUploadSensitive', 'Please remove passwords, OTPs, UPI PINs, ATM PINs and CVV numbers from screenshots or descriptions before uploading.')}</p>
                  </div>

                  {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">{t('fraudType', 'Fraud Type')} *</label>
                      <select 
                        required
                        value={fraudType} 
                        onChange={(e) => setFraudType(e.target.value)}
                        className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="">{t('selectFraudType', 'Select Fraud Type')}</option>
                        {fraudTypes.map(ft => (
                          <option key={ft} value={ft}>{t(`fraud_${ft.replace(/[^a-zA-Z]/g, '')}`, ft)}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-bold mb-2">{t('whatHappened', 'What happened?')} *</label>
                      <textarea 
                        required
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder={t('describeIncident', 'Briefly explain how the fraud happened...')}
                        className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-700 font-bold mb-2">{t('incidentDate', 'Date of Incident')} *</label>
                        <input 
                          type="date" 
                          required
                          value={incidentDate}
                          onChange={(e) => setIncidentDate(e.target.value)}
                          max={new Date().toISOString().split('T')[0]}
                          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-bold mb-2">{t('stateLocation', 'State/Location')} *</label>
                        <input 
                          type="text" 
                          required
                          value={stateLocation}
                          onChange={(e) => setStateLocation(e.target.value)}
                          placeholder={t('enterState', 'E.g., Maharashtra')}
                          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-bold mb-2">{t('amountLost', 'Amount Lost (₹)')} <span className="text-gray-400 font-normal">({t('optional', 'Optional')})</span></label>
                      <input 
                        type="number" 
                        min="0"
                        value={amountLost}
                        onChange={(e) => setAmountLost(e.target.value)}
                        placeholder="0"
                        className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-bold mb-2">{t('evidenceUpload', 'Evidence Upload')} <span className="text-gray-400 font-normal">({t('optional', 'Optional')})</span></label>
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors">
                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 mb-1">{t('clickUploadEvidence', 'Click here to upload evidence')}</p>
                        <p className="text-xs text-gray-500 mb-3">JPG, PNG, WEBP, or PDF (Max 5MB)</p>
                        <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/jpeg,image/png,image/webp,application/pdf" className="text-sm" />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70 mt-6"
                    >
                      {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
                      {t('submitReport', 'SUBMIT REPORT')}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-10 space-y-6 animate-fadeIn">
                  <div className="flex justify-center">
                    <div className="bg-green-100 p-4 rounded-full">
                      <CheckCircle className="w-16 h-16 text-green-600" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">{t('reportSubmitted', 'Report Submitted Successfully')}</h2>
                  
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 inline-block text-left mx-auto">
                    <p className="text-gray-600 mb-2">{t('reportId', 'Report ID')}: <span className="font-bold text-gray-900">{success.reportId}</span></p>
                    <p className="text-gray-600 mb-2">{t('status', 'Current Status')}: <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full text-sm font-medium"><Clock className="w-4 h-4" /> {success.status}</span></p>
                    <p className="text-gray-600">{t('submissionDate', 'Date')}: <span className="font-medium text-gray-900">{new Date(success.createdAt).toLocaleDateString()}</span></p>
                  </div>

                  <div className="bg-red-50 border border-red-200 p-6 rounded-xl text-red-900 mt-6 max-w-xl mx-auto">
                    <h3 className="font-bold text-lg mb-2">🚨 {t('importantNotice', 'Important Notice')}</h3>
                    <p>{t('notGovtAuthority', 'Cyber Rakshak is not a government authority. For immediate financial cyber fraud, call 1930 and report through the official cybercrime reporting system (cybercrime.gov.in).')}</p>
                  </div>

                  <div className="pt-6">
                    <button 
                      onClick={() => setSuccess(null)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-3 px-8 rounded-xl transition-colors"
                    >
                      {t('submitAnother', 'Submit Another Report')}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-50 p-3 rounded-xl">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{t('myReports', 'My Reports')}</h2>
              </div>

              {historyLoading ? (
                <div className="flex justify-center py-12">
                  <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-200">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">{t('noReportsFound', 'You have not submitted any reports yet.')}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.map((report) => (
                    <div key={report.reportId} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors shadow-sm flex flex-col sm:flex-row justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-mono text-sm text-gray-500">{report.reportId}</span>
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                            report.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                            report.status === 'Closed' ? 'bg-gray-100 text-gray-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {report.status}
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-900 text-lg mb-1">{t(`fraud_${report.fraudType.replace(/[^a-zA-Z]/g, '')}`, report.fraudType)}</h3>
                        <p className="text-sm text-gray-600">{t('incidentDate', 'Incident Date')}: {new Date(report.incidentDate).toLocaleDateString()}</p>
                      </div>
                      <div className="text-sm text-gray-500 sm:text-right flex flex-col justify-end">
                        {t('submittedOn', 'Submitted on')} {new Date(report.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
