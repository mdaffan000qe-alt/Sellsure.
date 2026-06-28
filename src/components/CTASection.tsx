import { motion } from 'framer-motion';
import { Shield, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CTASectionProps {
  onNavigate: (page: string) => void;
}

export default function CTASection({ onNavigate }: CTASectionProps) {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-text-primary via-gray-900 to-text-primary rounded-3xl p-8 sm:p-14 overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-success/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Build Trust with Your Customers?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
              Join 12,500+ verified sellers on SellSure and get your trust profile today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <button
                onClick={() => onNavigate('register')}
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-light hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-premium flex items-center justify-center gap-2"
              >
                Register Your Business
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('search')}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 hover:-translate-y-0.5 transition-premium"
              >
                Verify a Seller
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {['Free to register', 'Verified in 24 hours', 'Shareable profile'].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-sm text-gray-400">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
