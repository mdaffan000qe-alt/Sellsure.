import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShieldCheck, Star, MapPin } from 'lucide-react';
import { sellers } from '@/data/mockData';

interface SearchSectionProps {
  onNavigate: (page: string, data?: any) => void;
  fullPage?: boolean;
}

export default function SearchSection({ onNavigate, fullPage = false }: SearchSectionProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredSellers = query.length > 0
    ? sellers.filter(s =>
        s.businessName.toLowerCase().includes(query.toLowerCase()) ||
        s.slug.toLowerCase().includes(query.toLowerCase()) ||
        s.instagram.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const showResults = focused && (query.length > 0);

  return (
    <section className={`relative ${fullPage ? 'min-h-[80vh] flex items-center pt-24' : 'py-16 sm:py-24'}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {fullPage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-3">
              Search & Verify Sellers
            </h1>
            <p className="text-text-secondary text-lg">
              Enter a seller name, Instagram username, or business name
            </p>
          </motion.div>
        )}

        {!fullPage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
              Verify Any Seller Instantly
            </h2>
            <p className="text-text-secondary">
              Search by name, Instagram handle, or business name
            </p>
          </motion.div>
        )}

        {/* Search Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fullPage ? 0.2 : 0 }}
          className="relative"
        >
          <div
            className={`relative flex items-center bg-white rounded-2xl border-2 transition-premium shadow-lg shadow-black/5 ${
              focused ? 'border-primary shadow-xl shadow-primary/10' : 'border-border hover:border-primary/30'
            }`}
          >
            <Search className={`absolute left-5 w-5 h-5 transition-premium ${focused ? 'text-primary' : 'text-text-tertiary'}`} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 200)}
              placeholder="Search seller name, Instagram username or business..."
              className="w-full py-4 sm:py-5 pl-13 pr-5 text-base sm:text-lg text-text-primary placeholder:text-text-tertiary bg-transparent outline-none rounded-2xl"
            />
            <button
              onClick={() => {
                if (filteredSellers.length === 1) {
                  onNavigate('profile', filteredSellers[0]);
                }
              }}
              className="hidden sm:flex items-center gap-2 mr-3 px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-premium"
            >
              Search
            </button>
          </div>

          {/* Results Dropdown */}
          <AnimatePresence>
            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-border shadow-xl shadow-black/10 overflow-hidden z-20"
              >
                {filteredSellers.length > 0 ? (
                  <div className="py-2">
                    {filteredSellers.map((seller) => (
                      <button
                        key={seller.id}
                        onClick={() => onNavigate('profile', seller)}
                        className="w-full flex items-center gap-4 px-5 py-4 hover:bg-surface-tertiary transition-premium text-left"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-success/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-lg font-bold text-primary">
                            {seller.businessName[0]}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-text-primary truncate">
                              {seller.businessName}
                            </span>
                            {seller.verified && (
                              <ShieldCheck className="w-4 h-4 text-success flex-shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-0.5">
                            <span className="text-sm text-text-tertiary">{seller.instagram}</span>
                            <span className="text-xs text-text-tertiary flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {seller.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          <span
                            className="text-sm font-bold"
                            style={{
                              color: seller.trustScore >= 90 ? '#16A34A' : seller.trustScore >= 70 ? '#2563EB' : seller.trustScore >= 50 ? '#F97316' : '#EF4444',
                            }}
                          >
                            {seller.trustScore}/100
                          </span>
                          <div className="flex items-center gap-0.5">
                            <Star className="w-3 h-3 fill-warning text-warning" />
                            <span className="text-xs text-text-tertiary">{seller.averageRating}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <Search className="w-10 h-10 text-text-tertiary mx-auto mb-3" />
                    <p className="text-text-secondary font-medium">No sellers found</p>
                    <p className="text-sm text-text-tertiary mt-1">Try a different search term</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Quick suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="text-sm text-text-tertiary">Try:</span>
          {['Velco', 'Craft by Niti', 'Tech Gadgets'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => {
                setQuery(suggestion);
                setFocused(true);
                inputRef.current?.focus();
              }}
              className="px-3 py-1.5 bg-surface-tertiary text-sm text-text-secondary rounded-lg hover:bg-primary/5 hover:text-primary transition-premium"
            >
              {suggestion}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
