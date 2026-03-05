import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            B
          </div>
          <span className="font-bold text-lg text-gray-900">{t('appName')}</span>
        </div>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Bismillah Khan Services. Serving Gujar Khan with Pride.
        </p>
        <div className="mt-6 flex justify-center gap-6 text-gray-400 text-sm">
          <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">Contact Us</a>
        </div>
      </div>
    </footer>
  );
};
