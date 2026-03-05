import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, AREAS, ServiceProvider } from '../constants/data';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CheckCircle, AlertCircle, Loader2, User, Phone, MapPin, Briefcase, FileText, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const Register: React.FC = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [providers, setProviders] = useLocalStorage<ServiceProvider[]>('service_providers', []);
  
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    phone: '',
    area: '',
    experience: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus(null);

    // Basic validation
    if (!formData.name || !formData.category || !formData.phone || !formData.area || !formData.experience) {
      setTimeout(() => {
        setStatus({ type: 'error', message: t('errorRegister') });
        setIsLoading(false);
      }, 800);
      return;
    }

    const newProvider: ServiceProvider = {
      id: Date.now().toString(),
      ...formData,
      isFeatured: false,
      createdAt: Date.now()
    };

    setTimeout(() => {
      setProviders([...providers, newProvider]);
      setStatus({ type: 'success', message: t('successRegister') });
      setIsLoading(false);
      
      // Reset form
      setFormData({
        name: '',
        category: '',
        phone: '',
        area: '',
        experience: '',
        description: ''
      });

      // Redirect after success
      setTimeout(() => navigate('/listing'), 2000);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{t('registerTitle')}</h1>
        <p className="text-gray-500">Fill out the form below to showcase your skills to thousands of people in Gujar Khan.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl border border-gray-100 p-8 shadow-xl shadow-emerald-50"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {status && (
            <div className={`p-4 rounded-xl flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
              {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              <span className="font-medium">{status.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <User className="w-4 h-4 text-emerald-500" />
                {t('name')}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="e.g. Muhammad Ahmed"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500" />
                {t('phoneNumber')}
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="0300 1234567"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-500" />
                {t('skillCategory')}
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all"
              >
                <option value="">Select Category</option>
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat[language]}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-500" />
                {t('area')}
              </label>
              <select
                required
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all"
              >
                <option value="">Select Area</option>
                {AREAS.map(area => (
                  <option key={area.id} value={area.id}>{area[language]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <Star className="w-4 h-4 text-emerald-500" />
              {t('experience')}
            </label>
            <input
              type="number"
              required
              min="0"
              max="50"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all"
              placeholder="e.g. 5"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-500" />
              {t('description')}
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all min-h-[120px]"
              placeholder="Tell people about your work..."
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : t('save')}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
