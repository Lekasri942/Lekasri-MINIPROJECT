import React, { useState } from 'react';
import { Mail, Lock, User, Globe, AlertCircle, Loader } from 'lucide-react';
import { languages } from '../translations';

export default function Auth({ lang, translations, onAuthSuccess }) {
  const t = translations[lang].auth;

  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [preferredLang, setPreferredLang] = useState(lang);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const url = isLogin 
      ? 'http://localhost:5000/api/auth/login' 
      : 'http://localhost:5000/api/auth/register';

    const body = isLogin 
      ? { email, password } 
      : { name, email, password, preferredLanguage: preferredLang };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Success
      onAuthSuccess(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-8">
        {/* Title */}
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6 text-center leading-tight">
          {isLogin ? t.loginTitle : t.registerTitle}
        </h2>

        {/* Error Box */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm p-3 rounded-lg flex items-center space-x-2 mb-6">
            <AlertCircle className="h-4.5 w-4.5 text-red-650 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field (Register Only) */}
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                {t.name}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-450" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Rahul Sharma"
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl bg-white shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm text-slate-800"
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              {t.email}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-slate-450" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@email.com"
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl bg-white shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm text-slate-850"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              {t.password}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-slate-450" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••"
                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl bg-white shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm text-slate-850"
              />
            </div>
          </div>

          {/* Preferred Language Field (Register Only) */}
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                {t.langPref}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Globe className="h-4 w-4 text-slate-450" />
                </div>
                <select
                  value={preferredLang}
                  onChange={(e) => setPreferredLang(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm text-slate-850 cursor-pointer"
                >
                  {languages.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name} ({l.label})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-900 hover:bg-indigo-800 disabled:bg-indigo-350 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center space-x-2 mt-6 cursor-pointer shadow-md"
          >
            {loading ? (
              <Loader className="h-5 w-5 animate-spin" />
            ) : (
              <span>{isLogin ? t.submitLogin : t.submitRegister}</span>
            )}
          </button>
        </form>

        {/* Switch Button */}
        <div className="mt-6 text-center border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError(null);
            }}
            className="text-xs text-indigo-700 hover:text-indigo-900 hover:underline font-semibold cursor-pointer"
          >
            {isLogin ? t.switchRegister : t.switchLogin}
          </button>
        </div>
      </div>
    </div>
  );
}
