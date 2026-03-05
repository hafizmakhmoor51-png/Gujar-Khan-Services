import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, AREAS, ServiceProvider } from '../constants/data';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ServiceCard } from '../components/ServiceCard';
import { Search, Filter, MapPin, Briefcase, X, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Listing: React.FC = () => {
  const { t, language, isRtl } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [providers] = useLocalStorage<ServiceProvider[]>('service_providers', []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedArea, setSelectedArea] = useState('all');

  const filteredProviders = useMemo(() => {
    return providers.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesArea = selectedArea === 'all' || p.area === selectedArea;
      return matchesSearch && matchesCategory && matchesArea;
    }).sort((a, b) => b.createdAt - a.createdAt);
  }, [providers, searchQuery, selectedCategory, selectedArea]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedArea('all');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{t('allProviders')}</h1>
        <p className="text-gray-500">Find the right professional for your needs in Gujar Khan.</p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
          >
            <option value="all">{t('categories')}: {t('allAreas')}</option>
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>{cat[language]}</option>
            ))}
          </select>

          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 text-sm font-medium"
          >
            <option value="all">{t('selectArea')}: {t('allAreas')}</option>
            {AREAS.map(area => (
              <option key={area.id} value={area.id}>{area[language]}</option>
            ))}
          </select>

          {(searchQuery || selectedCategory !== 'all' || selectedArea !== 'all') && (
            <button
              onClick={clearFilters}
              className="p-3 text-gray-400 hover:text-red-500 transition-colors"
              title="Clear Filters"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProviders.map((provider) => (
            <ServiceCard key={provider.id} provider={provider} />
          ))}
        </AnimatePresence>
      </div>

      {filteredProviders.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">{t('noProviders')}</h3>
          <p className="text-gray-500">Try adjusting your filters or search query.</p>
          <button
            onClick={clearFilters}
            className="mt-6 px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
