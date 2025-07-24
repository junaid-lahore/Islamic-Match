import React, { useState } from 'react';
import { Search, Filter, Heart, MessageCircle, Eye, MapPin, GraduationCap, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../hooks/useTranslation';
import { mockUsers } from '../data/mockUsers';
import { User } from '../types';

const SearchSection: React.FC = () => {
  const [filters, setFilters] = useState({
    ageMin: 18,
    ageMax: 40,
    location: '',
    education: '',
    religiosity: '',
    hijab: '',
    prayer: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(mockUsers);
  const { t } = useTranslation();

  const handleFilterChange = (key: string, value: string | number) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Apply filters
    const filtered = mockUsers.filter(user => {
      if (user.age < newFilters.ageMin || user.age > newFilters.ageMax) return false;
      if (newFilters.location && !user.location.toLowerCase().includes(newFilters.location.toLowerCase())) return false;
      if (newFilters.education && user.education !== newFilters.education) return false;
      if (newFilters.religiosity && user.religiosity !== newFilters.religiosity) return false;
      if (newFilters.hijab && user.hijab?.toString() !== newFilters.hijab) return false;
      if (newFilters.prayer && user.prayer !== newFilters.prayer) return false;
      return true;
    });
    
    setFilteredUsers(filtered);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('search.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Use our advanced filters to find someone who shares your values and aspirations
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by location, profession, or interests..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-200"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Advanced Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 pt-6 border-t border-gray-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('search.ageRange')}
                    </label>
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        value={filters.ageMin}
                        onChange={(e) => handleFilterChange('ageMin', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                        min="18"
                        max="60"
                      />
                      <input
                        type="number"
                        value={filters.ageMax}
                        onChange={(e) => handleFilterChange('ageMax', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                        min="18"
                        max="60"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('search.location')}
                    </label>
                    <input
                      type="text"
                      value={filters.location}
                      onChange={(e) => handleFilterChange('location', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                      placeholder="City or Country"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('search.religiosity')}
                    </label>
                    <select
                      value={filters.religiosity}
                      onChange={(e) => handleFilterChange('religiosity', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="">Any</option>
                      <option value="Very Religious">Very Religious</option>
                      <option value="Practicing">Practicing</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Learning">Learning</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('search.prayer')}
                    </label>
                    <select
                      value={filters.prayer}
                      onChange={(e) => handleFilterChange('prayer', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="">Any</option>
                      <option value="Regular">Regular</option>
                      <option value="Sometimes">Sometimes</option>
                      <option value="Learning">Learning</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={user.image}
                  alt={user.name}
                  className="w-full h-64 object-cover"
                />
                {user.verified && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                    <Star className="w-3 h-3" />
                    <span>{t('profile.verified')}</span>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                  {user.lastActive}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{user.name}</h3>
                  <span className="text-gray-600">{user.age} {t('profile.age')}</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{user.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <GraduationCap className="w-4 h-4" />
                    <span className="text-sm">{user.education}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{user.bio}</p>

                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-1"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{t('profile.viewProfile')}</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Heart className="w-4 h-4 text-gray-600" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gray-600" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No matches found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more profiles</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SearchSection;