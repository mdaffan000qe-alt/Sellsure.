import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Send, CheckCircle2, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { faqs } from '@/data/mockData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-surface-secondary pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary">Get in Touch</h1>
          <p className="mt-3 text-text-secondary text-lg">We're here to help. Reach out to us anytime.</p>
        </motion.div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-6 border border-border-light hover:shadow-lg hover:-translate-y-0.5 transition-premium text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-1">Email Us</h3>
            <p className="text-text-secondary text-sm mb-3">For general inquiries and support</p>
            <p className="text-primary font-semibold">support@sellsure.in</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-6 border border-border-light hover:shadow-lg hover:-translate-y-0.5 transition-premium text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-7 h-7 text-success" />
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-1">WhatsApp</h3>
            <p className="text-text-secondary text-sm mb-3">Chat with us directly</p>
            <p className="text-success font-semibold">+91 98765 43210</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-border-light shadow-sm"
          >
            <h2 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <Send className="w-5 h-5 text-primary" />
              Send us a Message
            </h2>

            {submitted && (
              <div className="mb-6 p-4 bg-success/5 border border-success/20 rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                <p className="text-sm text-success font-medium">Message sent successfully! We'll get back to you soon.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-surface-tertiary rounded-xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-surface-tertiary rounded-xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 bg-surface-tertiary rounded-xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us more..."
                  className="w-full px-4 py-3 bg-surface-tertiary rounded-xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-premium"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-border-light overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-surface-tertiary/50 transition-premium"
                  >
                    <span className="font-semibold text-text-primary text-sm pr-4">{faq.question}</span>
                    {expandedFaq === i ? (
                      <ChevronUp className="w-5 h-5 text-text-tertiary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-text-tertiary flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === i && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="px-4 pb-4"
                    >
                      <p className="text-sm text-text-secondary leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
