import React, { useState } from 'react';
import { BookOpen, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../hooks/useLanguage';
import { islamicContent } from '../data/islamicContent';

const IslamicGuidance: React.FC = () => {
  const [currentContent, setCurrentContent] = useState(0);
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();

  const nextContent = () => {
    setCurrentContent((prev) => (prev + 1) % islamicContent.length);
  };

  const prevContent = () => {
    setCurrentContent((prev) => (prev - 1 + islamicContent.length) % islamicContent.length);
  };

  const current = islamicContent[currentContent];

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-2xl">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('guidance.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('guidance.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-8 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Quote className="w-8 h-8" />
                  <span className="text-lg font-semibold">
                    {current.type === 'verse' ? 'Quranic Verse' : 'Hadith'}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={prevContent}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextContent}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentContent}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Arabic Text */}
                  <div className="text-center mb-8">
                    <p className="text-2xl md:text-3xl font-arabic leading-relaxed text-gray-800 mb-4" dir="rtl">
                      {current.arabic}
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full" />
                  </div>

                  {/* Translation */}
                  <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                    <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center">
                      "{current.translation[currentLanguage]}"
                    </p>
                  </div>

                  {/* Reference */}
                  <div className="text-center">
                    <span className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">
                      {current.reference}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {islamicContent.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentContent(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentContent
                    ? 'bg-emerald-500 scale-125'
                    : 'bg-gray-300 hover:bg-emerald-300'
                }`}
              />
            ))}
          </div>

          {/* Blog Articles Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Islamic Marriage Guidance Articles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'The Islamic Way of Choosing a Life Partner',
                  excerpt: 'Understanding the principles of Islamic courtship and marriage selection...',
                  image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400'
                },
                {
                  title: 'Building a Strong Islamic Marriage',
                  excerpt: 'Essential foundations for a blessed and harmonious Islamic marriage...',
                  image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400'
                },
                {
                  title: 'The Role of Families in Islamic Marriage',
                  excerpt: 'How families can support and guide the marriage process according to Islam...',
                  image: 'https://images.pexels.com/photos/1024992/pexels-photo-1024992.jpeg?auto=compress&cs=tinysrgb&w=400'
                }
              ].map((article, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h4 className="font-bold text-gray-900 mb-3">{article.title}</h4>
                    <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
                    <button className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                      Read More →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IslamicGuidance;