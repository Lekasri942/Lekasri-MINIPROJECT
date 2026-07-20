import React, { useState, useEffect } from 'react';
import { Search, Volume2, Square, Scale, AlertCircle, Loader } from 'lucide-react';

// Maps language code to Web Speech API lang tags
const langVoiceTags = {
  en: 'en-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  ml: 'ml-IN',
  kn: 'kn-IN',
  bn: 'bn-IN',
  mr: 'mr-IN',
};

export default function LegalInformation({ lang, translations, selectedCategory, setSelectedCategory }) {
  const t = translations[lang].legalInfo;
  const categoriesTranslations = translations[lang].categories;

  const [legalData, setLegalData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);

  // Fetch legal data from backend
  const fetchLegalData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Build request query
      let url = 'http://localhost:5000/api/legal';
      const params = [];
      if (selectedCategory) params.push(`category=${encodeURIComponent(selectedCategory)}`);
      if (searchTerm) params.push(`search=${encodeURIComponent(searchTerm)}`);
      
      if (params.length > 0) {
        url += `?${params.join('&')}`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to load legal information');
      const data = await res.json();
      setLegalData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLegalData();
    // Stop any speech when switching filters/pages
    stopSpeech();
  }, [selectedCategory, searchTerm]);

  // Handle Text-To-Speech (TTS)
  const speak = (id, textToSpeak) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    // Stop current speech if speaking
    window.speechSynthesis.cancel();

    if (speakingId === id) {
      setSpeakingId(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    // Configure voice tag
    utterance.lang = langVoiceTags[lang] || 'en-IN';
    
    // Try to find a local voice corresponding to the selected language
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(langVoiceTags[lang] || 'en'));
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      setSpeakingId(null);
    };

    utterance.onerror = () => {
      setSpeakingId(null);
    };

    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  // Define categories array matching the backend
  const categories = [
    { name: '', label: t.all },
    { name: 'Women Rights', label: categoriesTranslations.women },
    { name: 'Child Rights', label: categoriesTranslations.child },
    { name: 'Labour Rights', label: categoriesTranslations.labour },
    { name: 'Consumer Rights', label: categoriesTranslations.consumer },
    { name: 'Property Rights', label: categoriesTranslations.property },
    { name: 'Cyber Crime Awareness', label: categoriesTranslations.cyber },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          {t.title}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          {t.subtitle}
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-xl mx-auto mb-8 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="block w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-800 text-sm placeholder-slate-450"
        />
      </div>

      {/* Category Pills Slider */}
      <div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-none snap-x justify-start md:justify-center">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide shrink-0 transition-all border cursor-pointer ${
              selectedCategory === cat.name
                ? 'bg-indigo-900 border-indigo-900 text-white shadow-sm'
                : 'bg-white border-slate-200 text-slate-750 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Loading & Error States */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader className="h-10 w-10 text-indigo-900 animate-spin mb-3" />
          <span className="text-slate-500 text-sm font-medium">Loading rights database...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 max-w-xl mx-auto flex items-start space-x-3 mb-8">
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-sm">Failed to connect to backend server</p>
            <p className="text-xs text-red-650 mt-1">Please ensure your backend is started and your MongoDB is running.</p>
          </div>
        </div>
      )}

      {/* Results grid */}
      {!loading && !error && (
        <>
          {legalData.length === 0 ? (
            <div className="text-center py-16 bg-white border border-slate-200 rounded-xl max-w-xl mx-auto p-6 shadow-sm">
              <Scale className="h-12 w-12 text-slate-305 mx-auto mb-4" />
              <p className="text-slate-700 font-semibold text-base mb-2">No Content Available</p>
              <p className="text-slate-500 text-sm">
                {t.noResults}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {legalData.map((item) => {
                // Get translated title & description
                const title = lang === 'en' ? item.title : (item.translations?.[lang]?.title || item.title);
                const description = lang === 'en' ? item.description : (item.translations?.[lang]?.description || item.description);
                const textToSpeechContent = `${title}. ${description}`;
                const isSpeaking = speakingId === item._id;

                return (
                  <div 
                    key={item._id} 
                    className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden"
                  >
                    <div>
                      {/* Tag */}
                      <span className="inline-block bg-indigo-50 text-indigo-900 text-xs font-bold px-2.5 py-1 rounded-md mb-4 border border-indigo-100">
                        {categoriesTranslations[item.category.toLowerCase().split(' ')[0]] || item.category}
                      </span>

                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 leading-snug">
                        {title}
                      </h3>
                      <p className="text-slate-650 text-sm leading-relaxed mb-6 whitespace-pre-line">
                        {description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      {/* TTS controls */}
                      <button
                        onClick={() => speak(item._id, textToSpeechContent)}
                        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer active-scale transition-all ${
                          isSpeaking 
                            ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200' 
                            : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100 border border-indigo-100'
                        }`}
                      >
                        {isSpeaking ? (
                          <>
                            <Square className="h-3.5 w-3.5 fill-current" />
                            <span>{t.stopBtn}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>{t.listenBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
