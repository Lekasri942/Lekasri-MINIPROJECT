import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import LegalInformation from './pages/LegalInformation';
import AskAssistant from './pages/AskAssistant';
import Documents from './pages/Documents';
import AboutUs from './pages/AboutUs';
import Auth from './pages/Auth';
import { translations } from './translations';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');

  // Read auth tokens on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('nyay_token');
    const storedUser = localStorage.getItem('nyay_user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (parsedUser.preferredLanguage) {
        setLang(parsedUser.preferredLanguage);
      }
    }
  }, []);

  const handleAuthSuccess = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    setLang(newUser.preferredLanguage || lang);
    localStorage.setItem('nyay_token', newToken);
    localStorage.setItem('nyay_user', JSON.stringify(newUser));
    setCurrentTab('home'); // Redirect to home after login
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('nyay_token');
    localStorage.removeItem('nyay_user');
    setCurrentTab('home');
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <Home
            lang={lang}
            translations={translations}
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'legal':
        return (
          <LegalInformation
            lang={lang}
            translations={translations}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'assistant':
        return (
          <AskAssistant
            lang={lang}
            translations={translations}
            user={user}
          />
        );
      case 'documents':
        return <Documents lang={lang} translations={translations} />;
      case 'about':
        return <AboutUs lang={lang} translations={translations} user={user} />;
      case 'auth':
        return (
          <Auth
            lang={lang}
            translations={translations}
            onAuthSuccess={handleAuthSuccess}
          />
        );
      default:
        return (
          <Home
            lang={lang}
            translations={translations}
            setCurrentTab={setCurrentTab}
            setSelectedCategory={setSelectedCategory}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Dynamic Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        lang={lang}
        setLang={setLang}
        translations={translations}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Dynamic View */}
      <main className="flex-grow">
        <div className="fade-enter-active">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <Footer lang={lang} translations={translations} />
    </div>
  );
}
