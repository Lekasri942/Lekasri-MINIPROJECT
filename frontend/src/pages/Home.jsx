import React from 'react';
import { 
  ArrowRight, 
  BookOpen, 
  Users, 
  Languages, 
  HeartHandshake, 
  Baby, 
  Briefcase, 
  ShoppingBag, 
  Home as HomeIcon, 
  ShieldAlert 
} from 'lucide-react';

export default function Home({ lang, translations, setCurrentTab, setSelectedCategory }) {
  const t = translations[lang].home;
  const categoriesTranslations = translations[lang].categories;

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    setCurrentTab('legal');
    window.scrollTo(0, 0);
  };

  const categories = [
    {
      id: 'women',
      name: 'Women Rights',
      label: categoriesTranslations.women,
      icon: HeartHandshake,
      color: 'bg-pink-50 border-pink-100 text-pink-700 hover:border-pink-300',
      iconColor: 'bg-pink-100 text-pink-600'
    },
    {
      id: 'child',
      name: 'Child Rights',
      label: categoriesTranslations.child,
      icon: Baby,
      color: 'bg-teal-50 border-teal-100 text-teal-700 hover:border-teal-300',
      iconColor: 'bg-teal-100 text-teal-600'
    },
    {
      id: 'labour',
      name: 'Labour Rights',
      label: categoriesTranslations.labour,
      icon: Briefcase,
      color: 'bg-amber-50 border-amber-100 text-amber-700 hover:border-amber-300',
      iconColor: 'bg-amber-100 text-amber-600'
    },
    {
      id: 'consumer',
      name: 'Consumer Rights',
      label: categoriesTranslations.consumer,
      icon: ShoppingBag,
      color: 'bg-blue-50 border-blue-100 text-blue-700 hover:border-blue-300',
      iconColor: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'property',
      name: 'Property Rights',
      label: categoriesTranslations.property,
      icon: HomeIcon,
      color: 'bg-indigo-50 border-indigo-100 text-indigo-700 hover:border-indigo-300',
      iconColor: 'bg-indigo-100 text-indigo-650'
    },
    {
      id: 'cyber',
      name: 'Cyber Crime Awareness',
      label: categoriesTranslations.cyber,
      icon: ShieldAlert,
      color: 'bg-rose-50 border-rose-100 text-rose-750 hover:border-rose-350',
      iconColor: 'bg-rose-105 text-rose-600'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-900 via-indigo-850 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <span className="inline-block bg-indigo-800 text-amber-300 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            {t.heroTitle}
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            {t.heroTagline}
          </h1>
          <p className="text-indigo-200 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            {t.heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => setCurrentTab('assistant')}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all text-slate-900 font-bold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 text-base cursor-pointer"
            >
              <span>{t.btnAsk}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => {
                setSelectedCategory('');
                setCurrentTab('legal');
              }}
              className="w-full sm:w-auto bg-transparent border-2 border-indigo-400 hover:border-white hover:bg-indigo-800 active:scale-95 transition-all text-indigo-100 hover:text-white font-semibold px-8 py-3.5 rounded-lg text-base cursor-pointer"
            >
              {t.btnExplore}
            </button>
          </div>
        </div>
      </section>

      {/* Main Info Columns (Pillars) */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-slate-800 mb-12">
          {t.pillarsTitle}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1: Legal Awareness */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="p-3 bg-indigo-50 w-fit rounded-lg mb-6">
              <BookOpen className="h-6 w-6 text-indigo-650" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              {t.pillarAwarenessTitle}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {t.pillarAwarenessDesc}
            </p>
          </div>

          {/* Pillar 2: Support for Marginalized Communities */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="p-3 bg-indigo-50 w-fit rounded-lg mb-6">
              <Users className="h-6 w-6 text-indigo-650" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              {t.pillarSupportTitle}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {t.pillarSupportDesc}
            </p>
          </div>

          {/* Pillar 3: Multilingual Assistance */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="p-3 bg-indigo-50 w-fit rounded-lg mb-6">
              <Languages className="h-6 w-6 text-indigo-650" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              {t.pillarLangTitle}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {t.pillarLangDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="bg-slate-100 py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-4">
              {t.categoriesTitle}
            </h2>
            <p className="text-slate-650 text-sm sm:text-base">
              {t.categoriesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              return (
                <div
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.name)}
                  className={`p-6 rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center ${cat.color}`}
                >
                  <div className={`p-4 rounded-full mb-4 ${cat.iconColor} shadow-inner`}>
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">
                    {cat.label}
                  </h3>
                  <div className="flex items-center text-xs font-semibold uppercase tracking-wider space-x-1 mt-2">
                    <span>{t.btnExplore.split(' ')[0]}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
