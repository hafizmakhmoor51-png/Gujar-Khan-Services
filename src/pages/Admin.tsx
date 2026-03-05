import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ServiceProvider } from '../constants/data';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ServiceCard } from '../components/ServiceCard';
import { Lock, ShieldCheck, Trash2, Star, LogOut } from 'lucide-react';
import { motion } from 'motion/react';

export const Admin: React.FC = () => {
  const { t } = useLanguage();
  const [providers, setProviders] = useLocalStorage<ServiceProvider[]>('service_providers', []);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Hardcoded password as requested
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      setProviders(providers.filter(p => p.id !== id));
    }
  };

  const handleToggleFeatured = (id: string) => {
    setProviders(providers.map(p => 
      p.id === id ? { ...p, isFeatured: !p.isFeatured } : p
    ));
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl"
        >
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto mb-6">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-center text-gray-900 mb-8">{t('adminLogin')}</h1>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">{t('password')}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500"
                placeholder="Enter admin password"
              />
              {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all"
            >
              {t('login')}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 flex items-center gap-3">
            <ShieldCheck className="w-10 h-10 text-emerald-600" />
            Admin Dashboard
          </h1>
          <p className="text-gray-500">Manage all service providers and featured listings.</p>
        </div>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="flex items-center gap-2 px-6 py-2 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {providers.map((provider) => (
          <ServiceCard
            key={provider.id}
            provider={provider}
            isAdmin={true}
            onDelete={handleDelete}
            onToggleFeatured={handleToggleFeatured}
          />
        ))}
      </div>

      {providers.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500">No providers registered yet.</p>
        </div>
      )}
    </div>
  );
};
