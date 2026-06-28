import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, Users, ShieldCheck, ShieldAlert, AlertTriangle,
  Star, BarChart3, Check, X, Eye,
  TrendingUp, ArrowLeft, Search
} from 'lucide-react';
import { sellers } from '@/data/mockData';

interface AdminPanelProps {
  onBack: () => void;
}

export default function AdminPanel({ onBack }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState('sellers');

  const tabs = [
    { id: 'sellers', label: 'Sellers', icon: Users, count: sellers.length },
    { id: 'reports', label: 'Reports', icon: AlertTriangle, count: 3 },
    { id: 'reviews', label: 'Reviews', icon: Star, count: 12 },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, count: null },
  ];

  const adminStats = [
    { label: 'Total Sellers', value: '12,547', change: '+124', icon: Users, color: '#2563EB' },
    { label: 'Verified', value: '10,892', change: '+89', icon: ShieldCheck, color: '#16A34A' },
    { label: 'Pending', value: '1,234', change: '+35', icon: ShieldAlert, color: '#F59E0B' },
    { label: 'Reports', value: '421', change: '-12', icon: AlertTriangle, color: '#EF4444' },
  ];

  return (
    <div className="min-h-screen bg-surface-secondary pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white border border-border-light flex items-center justify-center hover:bg-surface-tertiary transition-premium"
          >
            <ArrowLeft className="w-5 h-5 text-text-secondary" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              Admin Panel
            </h1>
            <p className="text-text-secondary text-sm">Manage sellers, reports, and platform settings</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {adminStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-border-light p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}10` }}>
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  stat.change.startsWith('+') ? 'text-success bg-success/10' : 'text-danger bg-danger/10'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
              <div className="text-xs text-text-tertiary mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-premium ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-text-secondary border border-border-light hover:bg-surface-tertiary'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.count !== null && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.id ? 'bg-white/20' : 'bg-surface-tertiary'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl border border-border-light overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-border-light">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2.5 bg-surface-tertiary rounded-xl border border-border-light text-sm outline-none focus:border-primary transition-premium"
              />
            </div>
          </div>

          {activeTab === 'sellers' && (
            <div className="divide-y divide-border-light">
              {sellers.map((seller) => (
                <div key={seller.id} className="flex items-center gap-4 p-4 hover:bg-surface-tertiary/50 transition-premium">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-success/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-primary">{seller.businessName[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-text-primary text-sm truncate">{seller.businessName}</span>
                      {seller.verified && <ShieldCheck className="w-4 h-4 text-success flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-text-tertiary">{seller.instagram} • {seller.location}</p>
                  </div>
                  <div className="hidden sm:block text-right">
                    <span className="text-sm font-bold" style={{
                      color: seller.trustScore >= 90 ? '#16A34A' : seller.trustScore >= 70 ? '#2563EB' : seller.trustScore >= 50 ? '#F97316' : '#EF4444',
                    }}>
                      {seller.trustScore}/100
                    </span>
                    <p className="text-xs text-text-tertiary">{seller.verificationStatus}</p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center hover:bg-success/20 transition-premium">
                      <Check className="w-4 h-4 text-success" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-danger/10 flex items-center justify-center hover:bg-danger/20 transition-premium">
                      <X className="w-4 h-4 text-danger" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-premium">
                      <Eye className="w-4 h-4 text-primary" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="divide-y divide-border-light">
              {[
                { seller: 'Unknown Seller', reason: 'Received fake product', amount: '₹2,500', date: '2 hours ago', status: 'pending' },
                { seller: 'Fashion Hub', reason: 'Did not deliver product', amount: '₹4,800', date: '5 hours ago', status: 'investigating' },
                { seller: 'Quick Deals', reason: 'Blocked after payment', amount: '₹1,200', date: '1 day ago', status: 'resolved' },
              ].map((report, i) => (
                <div key={i} className="flex items-center gap-4 p-4 hover:bg-surface-tertiary/50 transition-premium">
                  <div className="w-10 h-10 rounded-xl bg-danger/10 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-danger" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-semibold text-text-primary text-sm">{report.seller}</span>
                    <p className="text-xs text-text-tertiary">{report.reason}</p>
                  </div>
                  <div className="hidden sm:block text-right">
                    <span className="text-sm font-bold text-text-primary">{report.amount}</span>
                    <p className="text-xs text-text-tertiary">{report.date}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    report.status === 'pending' ? 'bg-warning/10 text-warning' :
                    report.status === 'investigating' ? 'bg-primary/10 text-primary' :
                    'bg-success/10 text-success'
                  }`}>
                    {report.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="p-8 text-center">
              <Star className="w-12 h-12 text-text-tertiary mx-auto mb-3" />
              <h3 className="font-semibold text-text-primary mb-1">Review Management</h3>
              <p className="text-sm text-text-tertiary">12 reviews pending moderation</p>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-surface-tertiary rounded-2xl p-6 text-center">
                  <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-text-primary mb-1">+127%</div>
                  <p className="text-sm text-text-tertiary">Growth this month</p>
                </div>
                <div className="bg-surface-tertiary rounded-2xl p-6 text-center">
                  <Users className="w-8 h-8 text-success mx-auto mb-3" />
                  <div className="text-3xl font-bold text-text-primary mb-1">45,823</div>
                  <p className="text-sm text-text-tertiary">Active users</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
