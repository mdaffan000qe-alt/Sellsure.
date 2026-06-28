import { motion } from 'framer-motion';
import {
  ShieldCheck, BarChart3, Building2, MessageSquare,
  Phone, Globe, MessageCircle, Image,
  RotateCcw, Truck, AlertTriangle, History,
  Clock, CalendarDays
} from 'lucide-react';

const features = [
  { icon: ShieldCheck, title: 'Verified Badge', description: 'Authentic verification mark for trusted sellers', color: '#16A34A' },
  { icon: BarChart3, title: 'Trust Score', description: 'AI-powered score from 0-100 based on multiple factors', color: '#2563EB' },
  { icon: Building2, title: 'Business Verification', description: 'Document-backed business legitimacy check', color: '#8B5CF6' },
  { icon: MessageSquare, title: 'Customer Reviews', description: 'Verified purchase reviews from real buyers', color: '#F59E0B' },
  { icon: Phone, title: 'Verified Contacts', description: 'Authenticated phone numbers and email addresses', color: '#EC4899' },
  { icon: Globe, title: 'Instagram Link', description: 'Direct link to verified Instagram profile', color: '#E11D48' },
  { icon: MessageCircle, title: 'WhatsApp Link', description: 'One-tap WhatsApp chat with the seller', color: '#16A34A' },
  { icon: Image, title: 'Product Gallery', description: 'Browse seller products before purchasing', color: '#06B6D4' },
  { icon: RotateCcw, title: 'Return Policy', description: 'Clear return and refund policy display', color: '#F97316' },
  { icon: Truck, title: 'Shipping Policy', description: 'Transparent shipping terms and timelines', color: '#6366F1' },
  { icon: AlertTriangle, title: 'Report Seller', description: 'Easy reporting system for fraudulent sellers', color: '#EF4444' },
  { icon: History, title: 'Complaint History', description: 'Track record of complaints and resolutions', color: '#78716C' },
  { icon: Clock, title: 'Response Time', description: 'Average seller response time tracking', color: '#0EA5E9' },
  { icon: CalendarDays, title: 'Years in Business', description: 'How long the business has been operating', color: '#84CC16' },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-success/5 text-success text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Everything You Need to Trust a Seller
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto text-lg">
            Comprehensive verification system designed to protect buyers in social commerce.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="group bg-white rounded-2xl p-5 border border-border-light hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-premium text-center"
            >
              <div
                className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center mb-3 transition-premium group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}10` }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <h3 className="text-sm font-semibold text-text-primary mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-text-tertiary leading-relaxed hidden sm:block">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
