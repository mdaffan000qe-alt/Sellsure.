import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Upload, CheckCircle2, ArrowLeft, ShieldAlert } from 'lucide-react';

interface ReportPageProps {
  onBack: () => void;
}

export default function ReportPage({ onBack }: ReportPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    sellerName: '',
    instagramUsername: '',
    whatsappNumber: '',
    transactionAmount: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-surface-secondary flex items-center justify-center pt-16 px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-lg border border-border-light"
        >
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Report Submitted</h2>
          <p className="text-text-secondary mb-6">
            Thank you for reporting. Our team will review this within 48 hours and take appropriate action.
          </p>
          <button
            onClick={onBack}
            className="w-full py-3.5 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dark transition-premium"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-secondary pt-20 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-premium mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Warning Banner */}
          <div className="bg-danger/5 border border-danger/20 rounded-2xl p-5 mb-6 flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-danger flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-text-primary">Report a Fraudulent Seller</h3>
              <p className="text-sm text-text-secondary mt-1">
                If you have been scammed or suspect fraud, submit this report. We take every report seriously and investigate thoroughly.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-border-light shadow-lg p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-danger/10 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-danger" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">Report Scam</h1>
                <p className="text-sm text-text-secondary">Help us keep the community safe</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Seller Name *</label>
                <input
                  type="text"
                  required
                  value={form.sellerName}
                  onChange={(e) => setForm({ ...form, sellerName: e.target.value })}
                  placeholder="Enter seller or business name"
                  className="w-full px-4 py-3.5 bg-surface-tertiary rounded-2xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Instagram Username</label>
                <input
                  type="text"
                  value={form.instagramUsername}
                  onChange={(e) => setForm({ ...form, instagramUsername: e.target.value })}
                  placeholder="@username"
                  className="w-full px-4 py-3.5 bg-surface-tertiary rounded-2xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">WhatsApp Number</label>
                <input
                  type="tel"
                  value={form.whatsappNumber}
                  onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3.5 bg-surface-tertiary rounded-2xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Transaction Amount (₹)</label>
                <input
                  type="text"
                  value={form.transactionAmount}
                  onChange={(e) => setForm({ ...form, transactionAmount: e.target.value })}
                  placeholder="Amount paid"
                  className="w-full px-4 py-3.5 bg-surface-tertiary rounded-2xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Description *</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe what happened in detail..."
                  className="w-full px-4 py-3.5 bg-surface-tertiary rounded-2xl border border-border-light focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-text-primary placeholder:text-text-tertiary transition-premium resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Upload Screenshots</label>
                <div className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary/30 transition-premium cursor-pointer">
                  <Upload className="w-8 h-8 text-text-tertiary mx-auto mb-2" />
                  <p className="text-sm text-text-secondary">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-text-tertiary mt-1">
                    PNG, JPG up to 5MB each
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-danger text-white font-semibold rounded-2xl hover:bg-danger/90 hover:shadow-lg hover:shadow-danger/25 hover:-translate-y-0.5 transition-premium text-base"
              >
                Submit Report
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
