import React from 'react';
import { Phone, MessageCircle, Star, MapPin, Briefcase } from 'lucide-react';
import { ServiceProvider, CATEGORIES, AREAS } from '../constants/data';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

interface ServiceCardProps {
  provider: ServiceProvider;
  isAdmin?: boolean;
  onDelete?: (id: string) => void;
  onToggleFeatured?: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ 
  provider, 
  isAdmin, 
  onDelete, 
  onToggleFeatured 
}) => {
  const { t, language, isRtl } = useLanguage();

  const categoryLabel = CATEGORIES.find(c => c.id === provider.category)?.[language] || provider.category;
  const areaLabel = AREAS.find(a => a.id === provider.area)?.[language] || provider.area;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
    >
      {provider.isFeatured && (
        <div className="absolute top-0 right-0 bg-amber-400 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
          {t('markFeatured')}
        </div>
      )}

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">{provider.name}</h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
            {categoryLabel}
          </span>
        </div>
      </div>

      <div className="space-y-2.5 mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin className="w-4 h-4 text-emerald-500" />
          <span>{areaLabel}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Briefcase className="w-4 h-4 text-emerald-500" />
          <span>{provider.experience} {t('years')} {t('experienceLabel')}</span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 mt-2 italic">
          "{provider.description}"
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <a
          href={`tel:${provider.phone}`}
          className="flex items-center justify-center gap-2 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          <Phone className="w-4 h-4" />
          {t('call')}
        </a>
        <a
          href={`https://wa.me/${provider.phone.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-500 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          {t('whatsapp')}
        </a>
      </div>

      {isAdmin && (
        <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
          <button
            onClick={() => onToggleFeatured?.(provider.id)}
            className="flex-1 py-2 text-xs font-medium border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            {provider.isFeatured ? t('unmarkFeatured') : t('markFeatured')}
          </button>
          <button
            onClick={() => onDelete?.(provider.id)}
            className="px-4 py-2 text-xs font-medium text-red-600 border border-red-100 rounded-lg hover:bg-red-50"
          >
            {t('delete')}
          </button>
        </div>
      )}
    </motion.div>
  );
};
