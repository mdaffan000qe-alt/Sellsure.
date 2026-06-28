import { motion } from 'framer-motion';
import { Shield, Eye, Heart, ShieldCheck, Users, AlertTriangle, Award, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">About SellSure</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-tight">
            Making Social Commerce{' '}
            <span className="bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
              Safe for Everyone
            </span>
          </h1>
          <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            SellSure is India's first trust verification platform for Instagram and WhatsApp sellers.
            We believe everyone deserves to shop online without fear of fraud.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl p-8 border border-primary/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-3">Our Mission</h2>
            <p className="text-text-secondary leading-relaxed">
              To make social commerce safe by helping buyers verify sellers before making payments.
              We aim to eliminate fraud and build a trusted ecosystem for online transactions happening
              outside traditional ecommerce platforms.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-success/5 to-success/10 rounded-3xl p-8 border border-success/10"
          >
            <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center mb-4">
              <Eye className="w-7 h-7 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-3">Our Vision</h2>
            <p className="text-text-secondary leading-relaxed">
              A world where every social media seller is verified and every buyer can shop with complete confidence.
              We envision SellSure becoming the universal trust standard for social commerce in India and beyond.
            </p>
          </motion.div>
        </div>

        {/* How we protect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-text-primary text-center mb-10">
            How SellSure Protects Buyers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Seller Verification',
                description: 'Every seller undergoes a thorough identity and business verification process before getting the SellSure badge.',
                color: '#16A34A',
              },
              {
                icon: Award,
                title: 'Trust Score System',
                description: 'Our proprietary Trust Score algorithm rates sellers from 0-100 based on verification, reviews, response rates, and more.',
                color: '#2563EB',
              },
              {
                icon: Users,
                title: 'Community Reviews',
                description: 'Only verified buyers can leave reviews, ensuring authentic feedback that helps others make informed decisions.',
                color: '#8B5CF6',
              },
              {
                icon: AlertTriangle,
                title: 'Scam Reporting',
                description: 'Our robust reporting system lets buyers flag fraudulent sellers, which are investigated and actioned within 48 hours.',
                color: '#EF4444',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-border-light hover:shadow-lg hover:-translate-y-0.5 transition-premium"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary via-primary-dark to-primary rounded-3xl p-8 sm:p-12 text-center text-white"
        >
          <Heart className="w-10 h-10 mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Built with Trust in Mind</h2>
          <p className="text-blue-100 max-w-xl mx-auto leading-relaxed">
            We are a team of passionate builders who experienced the challenges of social commerce firsthand.
            SellSure was born from the need to create a safer shopping experience for millions of
            Indians who buy through Instagram and WhatsApp every day.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
