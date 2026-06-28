import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SearchSection from '@/components/SearchSection';
import HowItWorks from '@/components/HowItWorks';
import FeaturesSection from '@/components/FeaturesSection';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTASection from '@/components/CTASection';
import TrustBadgesSection from '@/components/TrustBadgesSection';
import SellerProfile from '@/components/SellerProfile';
import ReportPage from '@/components/ReportPage';
import AboutPage from '@/components/AboutPage';
import ContactPage from '@/components/ContactPage';
import AuthPage from '@/components/AuthPage';
import Dashboard from '@/components/Dashboard';
import AdminPanel from '@/components/AdminPanel';
import Footer from '@/components/Footer';
import { Seller } from '@/data/mockData';

type Page = 'home' | 'search' | 'profile' | 'report' | 'about' | 'contact' | 'login' | 'register' | 'dashboard' | 'admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);


  const navigate = (page: string, data?: any) => {
    if (page === 'profile' && data) {
      setSelectedSeller(data);
    }
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showNavbar = !['login', 'register'].includes(currentPage);
  const showFooter = !['login', 'register', 'dashboard', 'admin', 'profile'].includes(currentPage);

  return (
    <div className="min-h-screen bg-white">
      {showNavbar && <Navbar currentPage={currentPage} onNavigate={navigate} />}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {currentPage === 'home' && (
            <>
              <HeroSection onNavigate={navigate} />
              <SearchSection onNavigate={navigate} />
              <TrustBadgesSection />
              <StatsSection />
              <HowItWorks />
              <FeaturesSection />
              <TestimonialsSection />
              <CTASection onNavigate={navigate} />
            </>
          )}

          {currentPage === 'search' && (
            <SearchSection onNavigate={navigate} fullPage />
          )}

          {currentPage === 'profile' && selectedSeller && (
            <SellerProfile
              seller={selectedSeller}
              onBack={() => navigate('home')}
              onNavigate={navigate}
            />
          )}

          {currentPage === 'report' && (
            <ReportPage onBack={() => navigate('home')} />
          )}

          {currentPage === 'about' && <AboutPage />}

          {currentPage === 'contact' && <ContactPage />}

          {currentPage === 'login' && (
            <AuthPage mode="login" onNavigate={navigate} />
          )}

          {currentPage === 'register' && (
            <AuthPage mode="register" onNavigate={navigate} />
          )}

          {currentPage === 'dashboard' && (
            <Dashboard onNavigate={navigate} />
          )}

          {currentPage === 'admin' && (
            <AdminPanel onBack={() => navigate('home')} />
          )}
        </motion.div>
      </AnimatePresence>

      {showFooter && <Footer onNavigate={navigate} />}
      <SpeedInsights />
    </div>
  );
}
