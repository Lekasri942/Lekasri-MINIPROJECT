import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, Volume2, Square, Scale, Clock, MessageSquare } from 'lucide-react';

export default function AskAssistant({ lang, translations, user }) {
  const t = translations[lang].assistant;

  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [history, setHistory] = useState([]);
  const [speakingMsgIndex, setSpeakingMsgIndex] = useState(null);
  
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize Web Speech SpeechRecognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      // Select speech lang based on active platform language
      const langTags = {
        en: 'en-IN',
        hi: 'hi-IN',
        ta: 'ta-IN',
        te: 'te-IN',
        ml: 'ml-IN',
        kn: 'kn-IN',
        bn: 'bn-IN',
        mr: 'mr-IN',
      };
      rec.lang = langTags[lang] || 'en-IN';

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (event) => {
        const text = event.results[0][0].transcript;
        setQuestion(text);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onerror = (e) => {
        console.error('Speech recognition error:', e);
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }

    // Stop speaking on clean up
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [lang]);

  // Fetch recent queries history
  const fetchHistory = async () => {
    try {
      const url = user 
        ? `http://localhost:5000/api/assistant/history?userId=${user.id}`
        : `http://localhost:5000/api/assistant/history`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch (err) {
      console.error('Error fetching query history:', err);
    }
  };

  useEffect(() => {
    fetchHistory();
    // Add introductory greeting on mount
    setMessages([
      {
        sender: 'bot',
        text: translations[lang].home.heroDesc,
        timestamp: new Date()
      }
    ]);
  }, [lang, user]);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Toggle Voice input Speech-to-Text (STT)
  const toggleSpeechInput = () => {
    if (!recognitionRef.current) {
      alert(t.unsupportedSTT);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setQuestion('');
      recognitionRef.current.start();
    }
  };

  // Submit text/voice question
  const handleSend = async (textToSend) => {
    const queryText = textToSend || question;
    if (!queryText.trim()) return;

    // Stop speech synthesis if speaking
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingMsgIndex(null);
    }

    // Add user message to chat bubbles
    const userMessage = {
      sender: 'user',
      text: queryText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setQuestion('');
    setIsTyping(true);

    try {
      const res = await fetch('http://localhost:5000/api/assistant/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: queryText,
          language: lang,
          userId: user ? user.id : null
        })
      });

      if (!res.ok) throw new Error();

      const data = await res.json();
      
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: data.response,
        timestamp: new Date()
      }]);

      // Refresh side history list
      fetchHistory();
    } catch (err) {
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: 'Error contacting legal assistant. Please check server connections.',
        timestamp: new Date(),
        error: true
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Handle Text-To-Speech (TTS) for responses
  const speakMessage = (index, text) => {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    if (speakingMsgIndex === index) {
      setSpeakingMsgIndex(null);
      return;
    }

    const cleanText = text.replace(/[*#●]/g, ''); // Clean markdown characters before speaking
    const utterance = new SpeechSynthesisUtterance(cleanText);

    const langTags = {
      en: 'en-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      ml: 'ml-IN',
      kn: 'kn-IN',
      bn: 'bn-IN',
      mr: 'mr-IN',
    };
    utterance.lang = langTags[lang] || 'en-IN';

    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(langTags[lang] || 'en'));
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      setSpeakingMsgIndex(null);
    };
    utterance.onerror = () => {
      setSpeakingMsgIndex(null);
    };

    setSpeakingMsgIndex(index);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Disclaimer Top Alert */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 rounded-r-xl flex items-start space-x-3 shadow-inner">
        <Scale className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-amber-850 font-medium">
          {t.disclaimer}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Recent Queries sidebar */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-4 shadow-sm h-fit">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-3">
            <Clock className="h-4 w-4 text-slate-500" />
            <h3 className="font-bold text-slate-700 text-sm">{t.historyTitle}</h3>
          </div>
          
          <div className="space-y-2 max-h-60 lg:max-h-96 overflow-y-auto pr-1">
            {history.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4">{t.noHistory}</p>
            ) : (
              history.map((h) => (
                <button
                  key={h._id}
                  onClick={() => handleSend(h.question)}
                  className="w-full text-left p-2.5 rounded-lg text-xs hover:bg-slate-100 text-slate-650 truncate block transition-colors border border-slate-50"
                >
                  {h.question}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat window */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[500px] overflow-hidden">
          {/* Header */}
          <div className="bg-indigo-900 text-white p-4 flex items-center space-x-2.5">
            <MessageSquare className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="font-bold text-sm sm:text-base leading-tight">ನ್ಯಾಯSahayak Bot</h2>
              <p className="text-indigo-200 text-xs">{t.subtitle}</p>
            </div>
          </div>

          {/* Messages Display */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((msg, index) => {
              const isBot = msg.sender === 'bot';
              const isSpeaking = speakingMsgIndex === index;

              return (
                <div 
                  key={index}
                  className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm relative ${
                    isBot 
                      ? msg.error 
                        ? 'bg-red-50 text-red-900 border border-red-250 rounded-tl-none' 
                        : 'bg-white text-slate-800 border border-slate-150 rounded-tl-none'
                      : 'bg-indigo-900 text-white rounded-tr-none'
                  }`}>
                    {/* Message Text */}
                    <div className="text-sm leading-relaxed whitespace-pre-line break-words">
                      {msg.text}
                    </div>

                    {/* Footer options (TTS speaker for assistant responses) */}
                    {isBot && !msg.error && (
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-end">
                        <button
                          onClick={() => speakMessage(index, msg.text)}
                          title={t.speakResponse}
                          className={`p-1 rounded cursor-pointer transition-colors ${
                            isSpeaking 
                              ? 'text-red-500 bg-red-50 hover:bg-red-100' 
                              : 'text-indigo-900 bg-indigo-50 hover:bg-indigo-100'
                          }`}
                        >
                          {isSpeaking ? <Square className="h-4.5 w-4.5 fill-current" /> : <Volume2 className="h-4.5 w-4.5" />}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Typing Loader */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-150 rounded-2xl rounded-tl-none p-4 shadow-sm text-sm text-slate-500 flex items-center space-x-1.5">
                  <span className="animate-bounce">●</span>
                  <span className="animate-bounce [animation-delay:0.2s]">●</span>
                  <span className="animate-bounce [animation-delay:0.4s]">●</span>
                  <span className="text-xs ml-1 font-semibold">{t.botTyping}</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Form Input Footer */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2"
          >
            {/* STT Microphone */}
            <button
              type="button"
              onClick={toggleSpeechInput}
              title={t.micTip}
              className={`p-3 rounded-xl transition-all cursor-pointer ${
                isListening 
                  ? 'bg-red-500 text-white animate-pulse shadow-md' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-650'
              }`}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            {/* Text input */}
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isListening ? t.listening : t.inputPlaceholder}
              disabled={isListening}
              className="flex-1 py-2.5 px-4 border border-slate-300 rounded-xl bg-white shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm text-slate-800 outline-none disabled:bg-red-50 disabled:text-red-700"
            />

            {/* Submit button */}
            <button
              type="submit"
              disabled={!question.trim()}
              className="p-3 bg-indigo-900 hover:bg-indigo-800 disabled:bg-slate-200 text-white disabled:text-slate-400 rounded-xl transition-colors cursor-pointer"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
