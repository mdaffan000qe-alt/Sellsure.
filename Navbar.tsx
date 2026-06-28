import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, User, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'search', label: 'Search' },
    { id: 'about', label: 'About' },
    { id: 'report', label: 'Report Scam' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-border-light"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => { onNavigate('home'); setMobileOpen(false); }}
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center transition-premium group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-primary/25">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">
                Sell<span className="text-primary">Sure</span>
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-premium ${
                    currentPage === item.id
                      ? 'text-primary bg-primary/5'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-tertiary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => onNavigate('login')}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-premium rounded-xl hover:bg-surface-tertiary"
              >
                <User className="w-4 h-4" />
                Login
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="btn-primary px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-premium"
              >
                Register Business
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl text-text-secondary hover:bg-surface-tertiary transition-premium"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 pt-16 bg-white md:hidden"
          >
            <div className="p-4 space-y-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-left font-medium transition-premium ${
                    currentPage === item.id
                      ? 'text-primary bg-primary/5'
                      : 'text-text-primary hover:bg-surface-tertiary'
                  }`}
                >
                  {item.label}
                  <ChevronRight className="w-4 h-4 text-text-tertiary" />
                </motion.button>
              ))}
              <div className="pt-4 space-y-3">
                <button
                  onClick={() => { onNavigate('login'); setMobileOpen(false); }}
                  className="w-full py-3.5 rounded-2xl border border-border text-text-primary font-semibold hover:bg-surface-tertiary transition-premium"
                >
                  Login
                </button>
                <button
                  onClick={() => { onNavigate('register'); setMobileOpen(false); }}
                  className="w-full py-3.5 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-premium"
                >
                  Register Business
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
