import { motion } from 'framer-motion';
import { Shield, CheckCircle2, Star, ArrowRight, ShieldCheck, TrendingUp, Users } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (page: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-green-50/20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-success/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />

        {/* Floating elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 right-[15%] hidden lg:block"
        >
          <div className="glass px-4 py-3 rounded-2xl shadow-lg shadow-black/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-xs font-semibold text-text-primary">Verified Seller</p>
              <p className="text-xs text-text-tertiary">Trust Score: 94</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-40 left-[10%] hidden lg:block"
        >
          <div className="glass px-4 py-3 rounded-2xl shadow-lg shadow-black/5 flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">P</div>
              <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center text-xs font-bold text-success">R</div>
              <div className="w-8 h-8 rounded-full bg-orange/20 flex items-center justify-center text-xs font-bold text-orange">A</div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3 h-3 fill-warning text-warning" />
                ))}
              </div>
              <p className="text-xs text-text-tertiary">342 verified reviews</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [-8, 12, -8] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-48 left-[20%] hidden xl:block"
        >
          <div className="glass px-4 py-3 rounded-2xl shadow-lg shadow-black/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-semibold text-text-primary">₹15Cr+</p>
              <p className="text-xs text-text-tertiary">Scams Prevented</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [5, -15, 5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute bottom-32 right-[12%] hidden xl:block"
        >
          <div className="glass px-4 py-3 rounded-2xl shadow-lg shadow-black/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-xs font-semibold text-text-primary">2.5L+ Buyers</p>
              <p className="text-xs text-text-tertiary">Trust SellSure</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-8"
          >
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">India's #1 Trust Platform for Social Commerce</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-text-primary leading-tight tracking-tight"
          >
            Shop with{' '}
            <span className="relative">
              <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                Confidence
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-primary to-success rounded-full origin-left"
              />
            </span>
            <span className="text-success">.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-text-secondary max-w-xl mx-auto leading-relaxed"
          >
            Verify Instagram & WhatsApp sellers before you buy. Check Trust Scores, read verified reviews, and shop safely.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => onNavigate('search')}
              className="btn-primary w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 transition-premium flex items-center justify-center gap-2 text-base"
            >
              <CheckCircle2 className="w-5 h-5" />
              Verify a Seller
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('register')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-text-primary font-semibold rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg hover:-translate-y-0.5 transition-premium flex items-center justify-center gap-2 text-base"
            >
              <Shield className="w-5 h-5 text-primary" />
              Register Your Business
            </button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {['V', 'A', 'P', 'S', 'R'].map((letter, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                    style={{
                      backgroundColor: ['#2563EB', '#16A34A', '#F59E0B', '#8B5CF6', '#EF4444'][i],
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <span className="text-sm text-text-secondary">
                <strong className="text-text-primary">12,500+</strong> sellers verified
              </span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-border" />
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>
              <span className="text-sm text-text-secondary">
                <strong className="text-text-primary">4.8/5</strong> platform rating
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
