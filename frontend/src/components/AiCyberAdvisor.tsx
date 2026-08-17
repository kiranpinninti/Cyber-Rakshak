import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Bot,
  Send,
  User as UserIcon,
  RefreshCw,
  Copy,
  Check,
  Globe2,
  Sparkles,
} from 'lucide-react';
import { aiAdvisorAPI } from '../services/api';
import type { ChatMessage } from '../types';

export const AiCyberAdvisor: React.FC = () => {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      role: 'assistant',
      content: `🛡️ **Namaste! I am Rakshak AI, your dedicated Indian Cyber Incident Responder.**

I can help you with:
• **Emergency Fraud Recovery:** Instant steps if you lost money or shared OTP.
• **Digital Arrest & Extortion Defense:** How to handle fake CBI/Customs video calls.
• **UPI & Banking Protection:** Securing accounts, filing chargebacks, and 1930 reporting.
• **Digital Evidence Preservation:** Gathering proof for Cyber Police FIRs.

*Select an emergency scenario below or type your question in your preferred language!*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    {
      label: '🚨 Fake CBI / Digital Arrest Video Call',
      prompt: 'Someone is calling me on WhatsApp claiming to be CBI officer and threatening digital arrest over a parcel. What should I do immediately?',
    },
    {
      label: '💸 Money Deducted via UPI Scam',
      prompt: 'I just got scammed and ₹25,000 was transferred from my bank via GooglePay/UPI 20 minutes ago. How do I freeze the money and get refund?',
    },
    {
      label: '🔑 Shared OTP / Installed AnyDesk',
      prompt: 'I mistakenly told my bank OTP to a caller and installed AnyDesk on my mobile phone. How do I stop them from accessing my bank accounts?',
    },
    {
      label: '⚡ Electricity Bill Disconnection Message',
      prompt: 'I received a message saying electricity power will be disconnected at 9:30 PM tonight unless I call a number. Is this legitimate?',
    },
  ];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (promptToSend?: string) => {
    const text = promptToSend || inputPrompt;
    if (!text.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!promptToSend) setInputPrompt('');
    setLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.role, content: m.content }));
      const botReply = await aiAdvisorAPI.chat(text, history, language);

      const assistantMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ **Emergency Notice:** If you have experienced a financial scam within the last 2 hours, please immediately call **1930** (National Cyber Crime Helpline) or contact your bank's 24x7 fraud cell to freeze beneficiary accounts.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400" /> Rakshak AI Cyber Incident Advisor
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            24/7 AI-powered incident triage, victim recovery guidance, and Indian IT Act legal intelligence.
          </p>
        </div>

        {/* AI Language toggle */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 self-start sm:self-auto">
          <Globe2 className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-slate-400">{t('responseLanguage', 'Response Language:')}</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="en" className="bg-slate-900">English</option>
            <option value="hi" className="bg-slate-900">हिन्दी (Hindi)</option>
            <option value="te" className="bg-slate-900">తెలుగు (Telugu)</option>
            <option value="ta" className="bg-slate-900">தமிழ் (Tamil)</option>
            <option value="kn" className="bg-slate-900">ಕನ್ನಡ (Kannada)</option>
            <option value="ml" className="bg-slate-900">മലയാളം (Malayalam)</option>
            <option value="mr" className="bg-slate-900">मराठी (Marathi)</option>
            <option value="bn" className="bg-slate-900">বাংলা (Bengali)</option>
            <option value="gu" className="bg-slate-900">ગુજરાતી (Gujarati)</option>
            <option value="pa" className="bg-slate-900">ਪੰਜਾਬੀ (Punjabi)</option>
            <option value="or" className="bg-slate-900">ଓଡ଼ିଆ (Odia)</option>
            <option value="as" className="bg-slate-900">অসমীয়া (Assamese)</option>
            <option value="ur" className="bg-slate-900">اردو (Urdu)</option>
          </select>
        </div>
      </div>

      {/* Quick Triage Prompts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {quickPrompts.map((qp, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(qp.prompt)}
            disabled={loading}
            className="text-left p-3 rounded-xl bg-slate-900/70 hover:bg-slate-800/90 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between group cursor-pointer"
          >
            <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 transition">
              {qp.label}
            </span>
            <span className="text-[11px] text-slate-400 mt-1 line-clamp-2">
              {qp.prompt}
            </span>
          </button>
        ))}
      </div>

      {/* Chat Window */}
      <div className="glass-card flex flex-col h-[520px] border border-slate-800 relative">
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/20">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none shadow-md shadow-blue-600/20'
                    : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans space-y-2">
                  {msg.content}
                </div>

                <div
                  className={`mt-2.5 pt-2 flex items-center justify-between text-[10px] ${
                    msg.role === 'user' ? 'text-blue-200 border-t border-blue-500/30' : 'text-slate-500 border-t border-slate-800'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => copyMessage(msg.id, msg.content)}
                      className="hover:text-slate-300 flex items-center gap-1 transition cursor-pointer"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copy Advice
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 border border-slate-700">
                  <UserIcon className="w-4 h-4 text-slate-300" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
                <span className="text-sm text-slate-300 font-medium">
                  {t('aiFormulating', 'Rakshak AI is formulating incident response protocol...')}
                </span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-slate-950/80 border-t border-slate-800/80 rounded-b-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="Ask anything (e.g. 'I clicked a fake bank link, what should I do now?')..."
              className="input-field text-xs sm:text-sm py-2.5"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !inputPrompt.trim()}
              className="btn-primary py-2.5 px-4 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
