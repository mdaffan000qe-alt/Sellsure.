import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, Zap } from 'lucide-react';

export default function TrustBadgesSection() {
  const badges = [
    {
      icon: ShieldCheck,
      title: 'Bank-Grade Verification',
      description: 'Multi-layer verification process including identity, business, and social media checks.',
    },
    {
      icon: Lock,
      title: 'Data Privacy',
      description: 'Your data is encrypted and never shared. We follow strict privacy standards.',
    },
    {
      icon: Eye,
      title: 'Transparent Scoring',
      description: 'Our Trust Score algorithm is transparent. Sellers know exactly how to improve.',
    },
    {
      icon: Zap,
      title: 'Real-Time Updates',
      description: 'Trust Scores update in real-time based on reviews, complaints, and activity.',
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                <badge.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary text-sm">{badge.title}</h3>
                <p className="text-xs text-text-tertiary mt-1 leading-relaxed">{badge.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
