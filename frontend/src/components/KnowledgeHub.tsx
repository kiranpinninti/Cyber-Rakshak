import React, { useState } from 'react';
import {
  GraduationCap,
  Award,
  Phone,
  RefreshCw,
} from 'lucide-react';

interface QuizQuestion {
  id: number;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const KnowledgeHub: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      scenario: 'You receive a WhatsApp video call from a person in police uniform claiming you are under "Digital Arrest" for a drug package and must transfer money for verification. What is true?',
      options: [
        'Digital arrest is a real legal procedure and you must immediately transfer the money.',
        '"Digital Arrest" is 100% fake. Police/CBI never arrest citizens over video calls or demand money.',
        'You should share your bank OTP to clear your name.',
        'You should keep it a secret from family members.',
      ],
      correctIndex: 1,
      explanation: 'Police, CBI, ED or Customs NEVER conduct arrests via video calls, nor do they demand money transfers to "verify funds". Digital Arrest is a total fiction.',
    },
    {
      id: 2,
      scenario: 'A buyer on OLX sends you a QR code and says "Scan this QR code and enter your UPI PIN to receive ₹10,000 for your used furniture". What happens if you scan and enter your PIN?',
      options: [
        'You will instantly receive ₹10,000 in your bank account.',
        'Money will be DEDUCTED from your bank account because UPI PIN is strictly for sending money.',
        'Your bank account will be upgraded to merchant status.',
        'Nothing will happen without biometric authentication.',
      ],
      correctIndex: 1,
      explanation: 'CRITICAL RULE: UPI PIN is ONLY entered to SEND/DEDUCT money from your account. You NEVER need a PIN to receive payments or refunds.',
    },
    {
      id: 3,
      scenario: 'You get an SMS: "Dear Customer, your electricity power will be disconnected at 9:30 PM tonight due to unpaid bill. Call officer at 9876543210". What should you do?',
      options: [
        'Call the mobile number in the SMS and pay immediately using the link they send.',
        'Install the QuickSupport or AnyDesk app the officer recommends.',
        'Ignore the phone number in SMS and verify your bill status ONLY on your official electricity discom portal or electricity board app.',
        'Share your debit card CVV number with the officer.',
      ],
      correctIndex: 2,
      explanation: 'Electricity distribution companies (DISCOMs) never send personal mobile numbers for bill payments. Always check via the official electricity portal.',
    },
    {
      id: 4,
      scenario: 'What is the "Golden Hour" in cyber financial fraud in India, and what number should you dial immediately?',
      options: [
        'First 2 hours after the scam; call National Cyber Crime Helpline 1930 to freeze stolen funds in scammer accounts.',
        'First 24 hours; call your local electricity board.',
        'Within 7 days; send an email to social media platforms.',
        'Call your mobile network provider to change SIM card.',
      ],
      correctIndex: 0,
      explanation: 'Reporting within the first 2-4 hours to 1930 enables the Indian banking network (CFCFRMS) to freeze stolen money before fraudsters withdraw it from ATMs.',
    },
  ];

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (showResults) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  const score = calculateScore();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-cyan-400" /> Cyber Safety Academy & Emergency Directory
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Test your fraud spotting reflexes, learn essential cyber defense rules, and find official emergency contacts.
        </p>
      </div>

      {/* Interactive Phishing & Fraud Spotting Quiz */}
      <div className="glass-card p-6 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-400" /> Cyber Defense Readiness Quiz
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Test if you can spot India's most prevalent social engineering attacks</p>
          </div>
          {showResults && (
            <button
              onClick={resetQuiz}
              className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retake Quiz
            </button>
          )}
        </div>

        <div className="space-y-6">
          {quizQuestions.map((q, idx) => {
            const selectedOpt = selectedAnswers[q.id];
            const isCorrect = selectedOpt === q.correctIndex;

            return (
              <div key={q.id} className="p-4 bg-slate-900/70 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-200 leading-relaxed">
                    {q.scenario}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 pl-7">
                  {q.options.map((opt, optIdx) => {
                    let btnStyle = 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 border-slate-700/80';

                    if (showResults) {
                      if (optIdx === q.correctIndex) {
                        btnStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-bold';
                      } else if (selectedOpt === optIdx && !isCorrect) {
                        btnStyle = 'bg-red-500/20 text-red-300 border-red-500/50';
                      }
                    } else if (selectedOpt === optIdx) {
                      btnStyle = 'bg-blue-600 text-white border-blue-500';
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`text-left p-3 rounded-lg border text-xs transition cursor-pointer flex items-start gap-2 ${btnStyle}`}
                      >
                        <span className="font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {showResults && (
                  <div className={`mt-3 p-3 rounded-lg text-xs leading-relaxed pl-7 ${
                    isCorrect ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-red-500/10 text-red-300 border border-red-500/20'
                  }`}>
                    <strong>{isCorrect ? '✓ Correct!' : '✗ Incorrect:'}</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!showResults ? (
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setShowResults(true)}
              disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
              className="btn-primary py-2.5 px-6 text-xs font-bold shadow-lg shadow-blue-500/25 cursor-pointer disabled:opacity-50"
            >
              Submit Quiz & Check Score
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950 to-slate-900 border border-blue-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-black text-xl">
                {score}/{quizQuestions.length}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">
                  {score === 4 ? '🛡️ Cybersecurity Master (100%)' : score >= 2 ? '⚠️ Good Awareness, Stay Vigilant' : '🚨 High Scam Vulnerability'}
                </h4>
                <p className="text-xs text-slate-300">
                  {score === 4
                    ? 'Outstanding! You can accurately spot Digital Arrest, UPI traps, and SMS phishing.'
                    : 'Review the explanations above to protect your family and hard-earned savings.'}
                </p>
              </div>
            </div>
            <button
              onClick={resetQuiz}
              className="btn-primary text-xs py-2 px-4 whitespace-nowrap cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      {/* Cyber Emergency Contacts Directory */}
      <div className="glass-card p-6 border border-slate-800">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-emerald-400" /> Essential Indian Cyber Emergency Directory
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              Financial Frauds (24x7)
            </span>
            <h4 className="text-base font-bold text-white">National Cyber Helpline</h4>
            <p className="text-2xl font-black text-emerald-400 font-mono">1930</p>
            <p className="text-xs text-slate-400">Citizen Financial Cyber Fraud Reporting System to freeze funds.</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
              Official Reporting Portal
            </span>
            <h4 className="text-base font-bold text-white">National Cybercrime Portal</h4>
            <p className="text-sm font-bold text-blue-400 font-mono">cybercrime.gov.in</p>
            <p className="text-xs text-slate-400">Lodge anonymous or formal complaints with State Cyber Police.</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
              DoT / TRAI Verification
            </span>
            <h4 className="text-base font-bold text-white">Sanchar Saathi Portal</h4>
            <p className="text-sm font-bold text-cyan-400 font-mono">sancharsaathi.gov.in</p>
            <p className="text-xs text-slate-400">Block lost/stolen mobile phones (CEIR) and check connections in your name (TAFCOP).</p>
          </div>
        </div>
      </div>
    </div>
  );
};
