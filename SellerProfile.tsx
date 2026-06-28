import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck, ShieldAlert, Star, MapPin, Clock, Phone,
  Mail, Globe, MessageCircle, Share2, Flag, ArrowLeft,
  CheckCircle2, AlertTriangle, ChevronDown, ChevronUp,
  ThumbsUp, Calendar, TrendingUp, Package, Users,
  Copy, Check, BarChart3, QrCode, ExternalLink
} from 'lucide-react';
import { Seller } from '@/data/mockData';
import TrustScoreRing from './TrustScoreRing';

interface SellerProfileProps {
  seller: Seller;
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
}

export default function SellerProfile({ seller, onBack, onNavigate }: SellerProfileProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'products' | 'policies'>('overview');
  const [expandedPolicy, setExpandedPolicy] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [helpfulReviews, setHelpfulReviews] = useState<Set<string>>(new Set());

  const profileUrl = `sellsure.in/${seller.slug}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(`https://${profileUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleHelpful = (reviewId: string) => {
    setHelpfulReviews(prev => {
      const next = new Set(prev);
      if (next.has(reviewId)) next.delete(reviewId);
      else next.add(reviewId);
      return next;
    });
  };

  const tabs = [
    { id: 'overview' as const, label: 'Overview' },
    { id: 'reviews' as const, label: `Reviews (${seller.totalReviews})` },
    { id: 'products' as const, label: `Products (${seller.products.length})` },
    { id: 'policies' as const, label: 'Policies' },
  ];

  return (
    <div className="min-h-screen bg-surface-secondary pt-16">
      {/* Banner */}
      <div className="relative h-48 sm:h-64 bg-gradient-to-br from-primary via-primary-dark to-primary overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.1) 0%, transparent 50%),
                           radial-gradient(circle at 70% 60%, rgba(255,255,255,0.08) 0%, transparent 50%)`,
        }} />
        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 z-10 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-premium"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        {/* Actions */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-premium"
          >
            {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setShowQR(!showQR)}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-premium"
          >
            <QrCode className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-border-light shadow-lg shadow-black/5 overflow-hidden"
        >
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* Logo */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-primary/10 to-success/10 flex items-center justify-center border-4 border-white shadow-lg flex-shrink-0">
                <span className="text-3xl sm:text-4xl font-bold text-primary">
                  {seller.businessName[0]}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
                        {seller.businessName}
                      </h1>
                      {seller.verified ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-success/10 text-success text-xs font-semibold rounded-full">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-warning/10 text-warning text-xs font-semibold rounded-full">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Pending
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-text-secondary flex items-center gap-2">
                      <span>{seller.category}</span>
                      <span className="w-1 h-1 rounded-full bg-text-tertiary" />
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {seller.location}
                      </span>
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-sm">
                      <span className="text-text-tertiary font-mono bg-surface-tertiary px-2 py-0.5 rounded-lg flex items-center gap-1">
                        🔗 {profileUrl}
                        <button onClick={handleCopy} className="ml-1 hover:text-primary transition-premium">
                          {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </span>
                    </div>
                  </div>

                  {/* Trust Score Desktop */}
                  <div className="hidden sm:block">
                    <TrustScoreRing score={seller.trustScore} size={100} strokeWidth={6} />
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Score Mobile */}
            <div className="sm:hidden mt-6 flex justify-center">
              <TrustScoreRing score={seller.trustScore} size={110} strokeWidth={7} />
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Star, label: 'Rating', value: `${seller.averageRating}/5`, color: '#F59E0B' },
                { icon: Package, label: 'Orders', value: seller.completedOrders.toLocaleString(), color: '#2563EB' },
                { icon: Clock, label: 'Response', value: seller.responseTime, color: '#16A34A' },
                { icon: Calendar, label: 'Since', value: seller.businessSince, color: '#8B5CF6' },
              ].map((stat, i) => (
                <div key={i} className="bg-surface-tertiary rounded-2xl p-3 text-center">
                  <stat.icon className="w-5 h-5 mx-auto mb-1" style={{ color: stat.color }} />
                  <div className="text-sm font-bold text-text-primary">{stat.value}</div>
                  <div className="text-xs text-text-tertiary">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-success text-white font-semibold rounded-2xl hover:bg-success/90 hover:shadow-lg hover:shadow-success/25 hover:-translate-y-0.5 transition-premium">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-semibold rounded-2xl hover:shadow-lg hover:-translate-y-0.5 transition-premium">
                <Globe className="w-5 h-5" />
                Instagram
              </button>
              {seller.website && (
                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-premium">
                  <ExternalLink className="w-5 h-5" />
                  Website
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* QR Modal */}
        <AnimatePresence>
          {showQR && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
              onClick={() => setShowQR(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl p-8 max-w-sm w-full text-center"
                onClick={e => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold text-text-primary mb-2">Share Profile</h3>
                <p className="text-text-secondary text-sm mb-6">Scan this QR code to visit the seller's trust profile</p>
                <div className="w-48 h-48 mx-auto bg-surface-tertiary rounded-2xl flex items-center justify-center mb-4 border-2 border-dashed border-border">
                  <div className="text-center">
                    <QrCode className="w-16 h-16 text-text-tertiary mx-auto mb-2" />
                    <p className="text-xs text-text-tertiary font-mono">{profileUrl}</p>
                  </div>
                </div>
                <button
                  onClick={handleCopy}
                  className="w-full py-3 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dark transition-premium"
                >
                  {copied ? 'Copied!' : 'Copy Profile Link'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="mt-6 bg-white rounded-2xl border border-border-light shadow-sm overflow-hidden">
          <div className="flex overflow-x-auto border-b border-border-light">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-fit px-6 py-4 text-sm font-semibold whitespace-nowrap transition-premium ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-tertiary hover:text-text-secondary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* About */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-3">About Business</h3>
                    <p className="text-text-secondary leading-relaxed">{seller.about}</p>
                  </div>

                  {/* Contact Info */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-3">Contact Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { icon: Phone, label: 'Phone', value: seller.phone },
                        { icon: Mail, label: 'Email', value: seller.email },
                        { icon: Globe, label: 'Instagram', value: seller.instagram },
                        { icon: MessageCircle, label: 'WhatsApp', value: seller.whatsapp },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-surface-tertiary rounded-xl">
                          <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs text-text-tertiary">{item.label}</p>
                            <p className="text-sm font-medium text-text-primary truncate">{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verification Timeline */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-3">Verification Status</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Identity Verified', done: seller.verified, desc: 'Government ID verified' },
                        { label: 'Business Verified', done: seller.verified, desc: 'Business documents verified' },
                        { label: 'Social Media Verified', done: seller.verified, desc: 'Instagram & WhatsApp verified' },
                        { label: 'Contact Verified', done: seller.verified, desc: 'Phone number & email verified' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            item.done ? 'bg-success/10' : 'bg-surface-tertiary'
                          }`}>
                            {item.done ? (
                              <CheckCircle2 className="w-4 h-4 text-success" />
                            ) : (
                              <Clock className="w-4 h-4 text-text-tertiary" />
                            )}
                          </div>
                          <div>
                            <p className={`text-sm font-semibold ${item.done ? 'text-text-primary' : 'text-text-tertiary'}`}>
                              {item.label}
                            </p>
                            <p className="text-xs text-text-tertiary">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Detailed Stats */}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary mb-3">Business Metrics</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        { icon: TrendingUp, label: 'Response Rate', value: `${seller.responseRate}%` },
                        { icon: Users, label: 'Total Reviews', value: seller.totalReviews.toString() },
                        { icon: AlertTriangle, label: 'Complaints', value: seller.totalComplaints.toString() },
                        { icon: Star, label: 'Avg. Rating', value: `${seller.averageRating}/5` },
                        { icon: Package, label: 'Orders', value: seller.completedOrders.toLocaleString() },
                        { icon: BarChart3, label: 'Trust Score', value: `${seller.trustScore}/100` },
                      ].map((item, i) => (
                        <div key={i} className="bg-surface-tertiary rounded-2xl p-4 text-center">
                          <item.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                          <div className="text-lg font-bold text-text-primary">{item.value}</div>
                          <div className="text-xs text-text-tertiary">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {/* Rating Summary */}
                  <div className="flex items-center gap-6 p-4 bg-surface-tertiary rounded-2xl">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-text-primary">{seller.averageRating}</div>
                      <div className="flex items-center gap-0.5 mt-1">
                        {[1,2,3,4,5].map(i => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i <= Math.round(seller.averageRating) ? 'fill-warning text-warning' : 'text-border'}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-text-tertiary mt-1">{seller.totalReviews} reviews</p>
                    </div>
                    <div className="flex-1 space-y-1.5">
                      {[5,4,3,2,1].map(rating => {
                        const count = seller.reviews.filter(r => r.rating === rating).length;
                        const pct = seller.reviews.length > 0 ? (count / seller.reviews.length) * 100 : 0;
                        return (
                          <div key={rating} className="flex items-center gap-2">
                            <span className="text-xs text-text-tertiary w-4">{rating}</span>
                            <Star className="w-3 h-3 fill-warning text-warning" />
                            <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                              <div className="h-full bg-warning rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-xs text-text-tertiary w-8 text-right">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reviews */}
                  {seller.reviews.map((review) => (
                    <div key={review.id} className="bg-surface-tertiary rounded-2xl p-5">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">
                              {review.buyerName[0]}
                            </span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-text-primary text-sm">{review.buyerName}</span>
                              {review.verified && (
                                <span className="inline-flex items-center gap-0.5 text-xs text-success">
                                  <CheckCircle2 className="w-3 h-3" />
                                  Verified
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <div className="flex items-center gap-0.5">
                                {[1,2,3,4,5].map(i => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${i <= review.rating ? 'fill-warning text-warning' : 'text-border'}`}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-text-tertiary">{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-text-secondary leading-relaxed">{review.text}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-xs text-text-tertiary bg-white px-2 py-1 rounded-lg">
                          📦 {review.productPurchased}
                        </span>
                        <button
                          onClick={() => handleHelpful(review.id)}
                          className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg transition-premium ${
                            helpfulReviews.has(review.id)
                              ? 'bg-primary/10 text-primary'
                              : 'bg-white text-text-tertiary hover:text-text-secondary'
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          Helpful ({review.helpful + (helpfulReviews.has(review.id) ? 1 : 0)})
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'products' && (
                <motion.div
                  key="products"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                >
                  {seller.products.map((product) => (
                    <div
                      key={product.id}
                      className="bg-surface-tertiary rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-premium group"
                    >
                      <div className="aspect-square bg-gradient-to-br from-primary/5 to-success/5 flex items-center justify-center">
                        <Package className="w-10 h-10 text-text-tertiary group-hover:text-primary transition-premium" />
                      </div>
                      <div className="p-3">
                        <h4 className="text-sm font-semibold text-text-primary truncate">{product.name}</h4>
                        <p className="text-xs text-text-tertiary mt-0.5">{product.category}</p>
                        <p className="text-sm font-bold text-primary mt-1">₹{product.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'policies' && (
                <motion.div
                  key="policies"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {[
                    { title: 'Return Policy', icon: '↩️', content: seller.policies.returnPolicy },
                    { title: 'Shipping Policy', icon: '📦', content: seller.policies.shippingPolicy },
                  ].map((policy) => (
                    <div key={policy.title} className="bg-surface-tertiary rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setExpandedPolicy(expandedPolicy === policy.title ? null : policy.title)}
                        className="w-full flex items-center justify-between p-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{policy.icon}</span>
                          <span className="font-semibold text-text-primary">{policy.title}</span>
                        </div>
                        {expandedPolicy === policy.title ? (
                          <ChevronUp className="w-5 h-5 text-text-tertiary" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-text-tertiary" />
                        )}
                      </button>
                      <AnimatePresence>
                        {expandedPolicy === policy.title && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="px-4 pb-4 text-sm text-text-secondary leading-relaxed">
                              {policy.content}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Report Section */}
        <div className="mt-6 mb-8 flex items-center justify-center gap-4">
          <button
            onClick={() => onNavigate('report')}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-danger hover:bg-danger/5 rounded-xl transition-premium font-medium"
          >
            <Flag className="w-4 h-4" />
            Report this Seller
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-primary hover:bg-primary/5 rounded-xl transition-premium font-medium"
          >
            <Share2 className="w-4 h-4" />
            Share Profile
          </button>
        </div>
      </div>
    </div>
  );
}
