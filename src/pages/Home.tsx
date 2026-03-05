import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, AREAS, ServiceProvider } from '../constants/data';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ServiceCard } from '../components/ServiceCard';
import { ArrowRight, Search, MapPin, Users, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const { t, language, isRtl } = useLanguage();
  const [providers] = useLocalStorage<ServiceProvider[]>('service_providers', []);
  
  const featuredProviders = providers.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-50/50 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-6">
              <CheckCircle className="w-4 h-4" />
              Trusted in Gujar Khan
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 leading-[1.1]">
              {t('findServices')}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              {t('heroSubtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/listing"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
              >
                {t('allProviders')}
                <ArrowRight className={isRtl ? "rotate-180 w-5 h-5" : "w-5 h-5"} />
              </Link>
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-emerald-200 transition-all"
              >
                {t('register')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Workers', value: providers.length, icon: Users },
            { label: 'Categories', value: CATEGORIES.length, icon: Search },
            { label: 'Areas Covered', value: AREAS.length, icon: MapPin },
            { label: 'Satisfaction', value: '100%', icon: CheckCircle },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 text-center">
              <stat.icon className="w-6 h-6 text-emerald-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{t('categories')}</h2>
            <p className="text-gray-500">Browse services by skill</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/listing?category=${cat.id}`}
              className="group bg-white p-6 rounded-2xl border border-gray-100 text-center hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-50 transition-all"
            >
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mx-auto mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Search className="w-6 h-6" />
              </div>
              <span className="font-bold text-gray-900 block">{cat[language]}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      {featuredProviders.length > 0 && (
        <section className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{t('featuredProviders')}</h2>
              <p className="text-gray-500">Hand-picked top rated professionals</p>
            </div>
            <Link to="/listing" className="text-emerald-600 font-bold hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProviders.map((provider) => (
              <ServiceCard key={provider.id} provider={provider} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gray-900 rounded-[2.5rem] p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Are you a skilled worker?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto relative z-10">
            Join our growing community of professionals in Gujar Khan and get more work today.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-500 transition-all relative z-10"
          >
            {t('registerTitle')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
