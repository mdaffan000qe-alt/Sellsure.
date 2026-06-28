import { Shield, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-text-primary">
                Sell<span className="text-primary">Sure</span>
              </span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              India's Trust Platform for Instagram & WhatsApp sellers. Verify before you buy.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Search Sellers', page: 'search' },
                { label: 'Register Business', page: 'register' },
                { label: 'How It Works', page: 'home' },
                { label: 'Trust Score', page: 'home' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-sm text-text-secondary hover:text-primary transition-premium"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', page: 'about' },
                { label: 'Contact', page: 'contact' },
                { label: 'Report Scam', page: 'report' },
                { label: 'Careers', page: 'about' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-sm text-text-secondary hover:text-primary transition-premium"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'].map((item) => (
                <li key={item}>
                  <button className="text-sm text-text-secondary hover:text-primary transition-premium">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-tertiary">
            © 2025 SellSure. All rights reserved.
          </p>
          <p className="text-sm text-text-tertiary flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-danger fill-danger" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
