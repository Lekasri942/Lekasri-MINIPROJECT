import React, { useState } from 'react';
import { Scale, Globe, User, LogOut, Menu, X } from 'lucide-react';
import { languages } from '../translations';

export default function Navbar({ 
  currentTab, 
  setCurrentTab, 
  lang, 
  setLang, 
  translations, 
  user, 
  onLogout 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[lang].nav;

  const tabs = [
    { id: 'home', label: t.home },
    { id: 'legal', label: t.legalInfo },
    { id: 'assistant', label: t.assistant },
    { id: 'documents', label: t.documents },
    { id: 'about', label: t.aboutUs },
  ];

  return (
    <nav className="bg-indigo-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setCurrentTab('home')}
          >
            <Scale className="h-8 w-8 text-amber-400" />
            <span className="font-bold text-lg sm:text-xl tracking-wide font-sans">
              न्यायSahayak
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-1 items-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setCurrentTab(tab.id);
                  setIsOpen(false);
                }}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  currentTab === tab.id
                    ? 'bg-indigo-700 text-white border-b-2 border-amber-400'
                    : 'text-indigo-100 hover:bg-indigo-800 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Language Switcher & User Profile */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 bg-indigo-850 px-2.5 py-1.5 rounded-lg border border-indigo-700">
              <Globe className="h-4 w-4 text-amber-400" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent border-none text-white text-sm focus:ring-0 cursor-pointer font-medium outline-none"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} className="text-slate-800">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 text-sm bg-indigo-800 px-3 py-1.5 rounded-lg">
                  <User className="h-4 w-4 text-amber-300" />
                  <span className="font-medium">{user.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  title={t.logout}
                  className="p-1.5 text-indigo-200 hover:text-red-300 transition-colors cursor-pointer hover:bg-indigo-850 rounded-full"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentTab('auth')}
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-4 py-1.5 rounded-lg font-semibold text-sm transition-all duration-200 shadow-sm cursor-pointer"
              >
                {t.login}
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-2">
            {/* Language Switcher (Always visible on mobile next to menu) */}
            <div className="flex items-center space-x-1 bg-indigo-950 px-2 py-1 rounded-md text-xs">
              <Globe className="h-3.5 w-3.5 text-amber-400" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent border-none text-white text-xs focus:ring-0 cursor-pointer font-medium outline-none"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} className="text-slate-800">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-indigo-200 hover:text-white hover:bg-indigo-800 cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-indigo-950 border-t border-indigo-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setCurrentTab(tab.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentTab === tab.id
                    ? 'bg-indigo-800 text-white'
                    : 'text-indigo-200 hover:bg-indigo-900 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <div className="pt-4 pb-2 border-t border-indigo-800 px-3">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-indigo-200">
                    <User className="h-5 w-5 text-amber-400" />
                    <span className="font-semibold">{user.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsOpen(false);
                    }}
                    className="flex items-center space-x-1 text-red-400 hover:text-red-300 font-semibold py-1 px-2 rounded hover:bg-indigo-900"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>{t.logout}</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setCurrentTab('auth');
                    setIsOpen(false);
                  }}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 text-center font-bold py-2 rounded-md"
                >
                  {t.login}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
