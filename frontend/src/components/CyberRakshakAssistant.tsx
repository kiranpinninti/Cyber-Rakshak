import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Bot, User, Send, Mic, MicOff, AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { aiAdvisorAPI } from '../services/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function CyberRakshakAssistant() {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // @ts-ignore
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  const suggestedQuestions = [
    t('suggestedQ1', 'Is this message a scam?'),
    t('suggestedQ2', 'Is this website safe?'),
    t('suggestedQ3', 'Someone asked for my OTP. What should I do?'),
    t('suggestedQ4', 'I lost money online. What should I do?'),
    t('suggestedQ5', 'How can I report cyber fraud?')
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (recognition) {
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = i18n.language || 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    }
  }, [i18n.language]);

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      if (!recognition) {
        setError(t('voiceNotSupported', 'Voice input is not supported in this browser.'));
        return;
      }
      try {
        recognition.start();
        setIsListening(true);
      } catch {
        setIsListening(false);
      }
    }
  };

  const handleSubmit = async (text: string) => {
    if (!text.trim()) return;
    
    // Safety check - do not allow sending passwords/OTPs explicitly in chat
    if (/\b\d{4,6}\b/.test(text) && (text.toLowerCase().includes('otp') || text.toLowerCase().includes('pin'))) {
      setError(t('doNotShareOtp', 'For your safety, please DO NOT type your OTP or PIN here.'));
      return;
    }

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    setError(null);

    // If the user says they lost money, inject emergency guidance directly
    const lostMoneyKeywords = ['lost money', 'scammed', 'fraud happen', 'stolen', 'bank account empty', 'paise kat'];
    const isEmergency = lostMoneyKeywords.some(kw => text.toLowerCase().includes(kw));
    
    if (isEmergency) {
      setMessages([...newMessages, { 
        role: 'assistant', 
        content: `🚨 **EMERGENCY: Call 1930 immediately!**\n\nSince you have lost money, you must act fast:\n1. Call the national cybercrime helpline **1930** right now.\n2. Contact your bank or payment app to freeze your account.\n3. Register a complaint at the official portal: **cybercrime.gov.in**.\n\nDo not trust anyone claiming they can recover your money for a fee.`
      }]);
      setLoading(false);
      return;
    }

    try {
      const reply = await aiAdvisorAPI.chat(text, messages, i18n.language);
      setMessages(prev => [...prev, { role: 'assistant' as const, content: reply }]);
    } catch (err: any) {
      setError(err?.response?.data?.message || t('assistantFailed', 'I am having trouble connecting right now. Please try again later.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 h-[85vh] flex flex-col">
      <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline mb-4 shrink-0">
        <ArrowLeft className="w-4 h-4" />
        {t('goBack', 'Go Back')}
      </Link>

      <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden flex flex-col flex-1">
        
        {/* Header */}
        <div className="bg-blue-600 p-4 text-white flex items-center gap-3 shrink-0">
          <div className="bg-white/20 p-2 rounded-xl">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">🤖 {t('aiAssistantTitle', 'Cyber Rakshak Assistant')}</h1>
            <p className="text-blue-100 text-sm">{t('aiAssistantSubtitle', 'Your personal guide for online safety')}</p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 space-y-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-fadeIn">
              <div className="bg-blue-100 p-6 rounded-full">
                <Bot className="w-16 h-16 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('howCanIHelp', 'How can I help you stay safe?')}</h2>
                <p className="text-gray-600 max-w-md mx-auto">
                  {t('aiPrivacyNotice', 'I can answer your questions about cyber safety. I will never ask for your password, PIN, or OTP.')}
                </p>
              </div>
              
              <div className="w-full max-w-md space-y-2 text-left">
                <p className="text-sm font-bold text-gray-500 mb-3 uppercase tracking-wider">{t('suggestedQuestions', 'Suggested Questions')}</p>
                {suggestedQuestions.map((q, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSubmit(q)}
                    className="w-full text-left bg-white border border-blue-100 p-3 rounded-xl hover:bg-blue-50 hover:border-blue-300 transition-colors text-gray-800 shadow-sm"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fadeIn`}>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-gray-800 text-white' : 'bg-blue-600 text-white'}`}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={`max-w-[80%] rounded-2xl p-4 whitespace-pre-wrap text-sm md:text-base shadow-sm ${msg.role === 'user' ? 'bg-gray-900 text-white rounded-tr-sm' : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex gap-3 animate-fadeIn">
                  <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white border border-gray-200 text-gray-800 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2">
                    <RefreshCw className="w-5 h-5 animate-spin text-blue-500" />
                    <span>{t('thinking', 'Thinking...')}</span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 text-red-700 p-3 flex items-center gap-2 text-sm border-t border-red-100 shrink-0">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-200 shrink-0">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(input);
            }}
            className="flex gap-2"
          >
            <button
              type="button"
              onClick={toggleListening}
              className={`p-4 rounded-xl transition-colors ${isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              title={t('voiceInput', 'Voice Input')}
            >
              {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('typeQuestion', 'Type your question here...')}
              className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white p-4 rounded-xl transition-colors"
            >
              <Send className="w-6 h-6" />
            </button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-3">
            {t('neverShareSensitive', 'Never share your passwords, OTPs, or bank details with anyone.')}
          </p>
        </div>

      </div>
    </div>
  );
}
