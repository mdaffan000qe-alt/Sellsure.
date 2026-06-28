import { motion } from 'framer-motion';
import { UserPlus, Fingerprint, Building2, BarChart3, Link2 } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    title: 'Seller Registers',
    description: 'Seller creates an account and submits business details for verification.',
    color: '#2563EB',
    bgColor: 'rgba(37, 99, 235, 0.08)',
  },
  {
    icon: Fingerprint,
    title: 'Identity Verification',
    description: 'Government ID and personal details are verified securely.',
    color: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.08)',
  },
  {
    icon: Building2,
    title: 'Business Verification',
    description: 'Business documents, social media presence and legitimacy are checked.',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.08)',
  },
  {
    icon: BarChart3,
    title: 'Trust Score Generated',
    description: 'An AI-powered Trust Score (0-100) is calculated based on all parameters.',
    color: '#16A34A',
    bgColor: 'rgba(22, 163, 74, 0.08)',
  },
  {
    icon: Link2,
    title: 'Public Profile Created',
    description: 'Seller gets a shareable trust profile: sellsure.in/username',
    color: '#EC4899',
    bgColor: 'rgba(236, 72, 153, 0.08)',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 bg-surface-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/5 text-primary text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Get Verified in 5 Simple Steps
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto text-lg">
            Our verification process is thorough yet simple. Start building trust with your customers today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-white rounded-3xl p-6 h-full border border-border-light hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-premium">
                {/* Step number */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: step.bgColor }}
                  >
                    <step.icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                  <span className="text-xs font-bold text-text-tertiary uppercase tracking-wider">
                    Step {index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 lg:-right-4 transform -translate-y-1/2 z-10">
                  <div className="w-6 h-0.5 bg-border" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
