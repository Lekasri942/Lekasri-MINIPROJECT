import React from 'react';
import { Scale, Mail, Phone, Shield } from 'lucide-react';

export default function Footer({ lang, translations }) {
  const t = translations[lang].home;
  
  return (
    <footer className="bg-slate-900 text-slate-450 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Summary */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Scale className="h-7 w-7 text-amber-400" />
              <span className="text-white font-bold text-lg tracking-wide">न्यायSahayak</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              {t.footerDesc}
            </p>
          </div>

          {/* Quick Helpline Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">{t.footerContact}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2 text-slate-350">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Women Helpline: 1091 / 181</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-350">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Child Helpline: 1098</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-350">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Cyber Crime Helpline: 1930</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-350">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <span>contact@nyaysahayak.org.in</span>
              </li>
            </ul>
          </div>

          {/* Trust Disclaimer */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Legal Trust & Safety</h3>
            <div className="flex space-x-2 bg-slate-800 p-4 rounded-lg border border-slate-700">
              <Shield className="h-6 w-6 text-amber-450 shrink-0" />
              <p className="text-xs text-slate-400 leading-relaxed">
                This project provides general legal awareness and resources. It does not replace certified legal counsel or official police processes.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} न्यायSahayak. {t.rightsReserved}</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Use</a>
            <a href="#" className="hover:text-slate-300 font-medium text-indigo-400">Miniproject India</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
