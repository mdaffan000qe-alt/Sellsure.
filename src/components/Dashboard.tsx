import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, Eye, Star, MessageSquare, ShieldCheck,
  Settings, Upload, Link2, QrCode, Share2, LogOut,
  TrendingUp, Package, Bell, ChevronRight,
  Image, FileText, Clock
} from 'lucide-react';
import TrustScoreRing from './TrustScoreRing';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [activeSection, setActiveSection] = useState('overview');

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'profile', label: 'Edit Profile', icon: Settings },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'verification', label: 'Verification', icon: ShieldCheck },
  ];

  const quickStats = [
    { label: 'Profile Views', value: '2,847', change: '+12%', icon: Eye, color: '#2563EB' },
    { label: 'Trust Score', value: '94', change: '+2', icon: TrendingUp, color: '#16A34A' },
    { label: 'Total Reviews', value: '342', change: '+8', icon: Star, color: '#F59E0B' },
    { label: 'Messages', value: '23', change: '+5', icon: MessageSquare, color: '#8B5CF6' },
  ];

  const recentActivity = [
    { type: 'review', text: 'Priya S. left a 5-star review', time: '2 hours ago' },
    { type: 'view', text: 'Your profile was viewed 47 times today', time: '4 hours ago' },
    { type: 'score', text: 'Trust Score increased to 94', time: '1 day ago' },
    { type: 'message', text: 'New message from Rahul K.', time: '1 day ago' },
    { type: 'review', text: 'Sneha M. left a 4-star review', time: '3 days ago' },
  ];

  return (
    <div className="min-h-screen bg-surface-secondary pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Seller Dashboard</h1>
            <p className="text-text-secondary mt-1">Welcome back, Velco Fashion</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-xl bg-white border border-border-light flex items-center justify-center hover:bg-surface-tertiary transition-premium relative">
              <Bell className="w-5 h-5 text-text-secondary" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full text-white text-[10px] font-bold flex items-center justify-center">3</span>
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-border-light rounded-xl text-sm font-medium text-text-secondary hover:text-danger hover:border-danger/30 transition-premium"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-3xl border border-border-light shadow-sm p-4">
              {/* Profile Card */}
              <div className="text-center p-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-success/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-primary">V</span>
                </div>
                <h3 className="font-bold text-text-primary">Velco Fashion</h3>
                <p className="text-sm text-text-tertiary">Fashion & Clothing</p>
                <div className="mt-3 inline-flex items-center gap-1 px-2.5 py-1 bg-success/10 text-success text-xs font-semibold rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </div>
              </div>

              {/* Menu */}
              <div className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-premium ${
                      activeSection === item.id
                        ? 'bg-primary/5 text-primary'
                        : 'text-text-secondary hover:bg-surface-tertiary'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 space-y-6"
          >
            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {quickStats.map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl border border-border-light p-4 hover:shadow-lg hover:-translate-y-0.5 transition-premium">
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}10` }}
                    >
                      <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                    </div>
                    <span className="text-xs font-semibold text-success bg-success/10 px-2 py-0.5 rounded-full">
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
                  <div className="text-xs text-text-tertiary mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Trust Score + Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Trust Score */}
              <div className="bg-white rounded-3xl border border-border-light p-6 text-center">
                <h3 className="text-lg font-bold text-text-primary mb-4">Your Trust Score</h3>
                <TrustScoreRing score={94} size={140} strokeWidth={10} />
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { label: 'Identity', status: true },
                    { label: 'Business', status: true },
                    { label: 'Social', status: true },
                  ].map((item, i) => (
                    <div key={i} className="bg-surface-tertiary rounded-xl p-2 text-center">
                      <ShieldCheck className="w-4 h-4 text-success mx-auto mb-1" />
                      <span className="text-xs text-text-tertiary">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-3xl border border-border-light p-6">
                <h3 className="text-lg font-bold text-text-primary mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Upload, label: 'Upload Product', color: '#2563EB' },
                    { icon: Image, label: 'Update Banner', color: '#8B5CF6' },
                    { icon: Link2, label: 'Bio Link', color: '#16A34A' },
                    { icon: QrCode, label: 'QR Code', color: '#F59E0B' },
                    { icon: Share2, label: 'Share Profile', color: '#EC4899' },
                    { icon: FileText, label: 'Edit Policies', color: '#06B6D4' },
                  ].map((action, i) => (
                    <button
                      key={i}
                      className="flex items-center gap-3 p-3 bg-surface-tertiary rounded-xl hover:bg-surface-secondary hover:shadow-sm transition-premium text-left"
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${action.color}10` }}
                      >
                        <action.icon className="w-4 h-4" style={{ color: action.color }} />
                      </div>
                      <span className="text-sm font-medium text-text-primary">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Analytics Chart Placeholder */}
            <div className="bg-white rounded-3xl border border-border-light p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-text-primary">Profile Analytics</h3>
                <div className="flex items-center gap-1 bg-surface-tertiary rounded-xl p-1">
                  {['7D', '30D', '90D'].map((period) => (
                    <button
                      key={period}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-premium ${
                        period === '30D'
                          ? 'bg-white text-primary shadow-sm'
                          : 'text-text-tertiary hover:text-text-secondary'
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>

              {/* Simple Chart */}
              <div className="h-48 flex items-end justify-between gap-2 px-4">
                {[35, 48, 62, 55, 78, 65, 82, 90, 85, 94, 88, 92].map((value, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${value}%` }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className="flex-1 bg-gradient-to-t from-primary to-primary-light rounded-t-lg min-w-0 hover:opacity-80 transition-premium cursor-pointer"
                    style={{ maxWidth: 40 }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between mt-3 px-4">
                <span className="text-xs text-text-tertiary">Jan</span>
                <span className="text-xs text-text-tertiary">Feb</span>
                <span className="text-xs text-text-tertiary">Mar</span>
                <span className="text-xs text-text-tertiary">Apr</span>
                <span className="text-xs text-text-tertiary">May</span>
                <span className="text-xs text-text-tertiary">Jun</span>
                <span className="text-xs text-text-tertiary">Jul</span>
                <span className="text-xs text-text-tertiary">Aug</span>
                <span className="text-xs text-text-tertiary">Sep</span>
                <span className="text-xs text-text-tertiary">Oct</span>
                <span className="text-xs text-text-tertiary">Nov</span>
                <span className="text-xs text-text-tertiary">Dec</span>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-3xl border border-border-light p-6">
              <h3 className="text-lg font-bold text-text-primary mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-surface-tertiary rounded-xl hover:bg-surface-secondary transition-premium"
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'review' ? 'bg-warning/10' :
                      activity.type === 'view' ? 'bg-primary/10' :
                      activity.type === 'score' ? 'bg-success/10' :
                      'bg-purple-500/10'
                    }`}>
                      {activity.type === 'review' && <Star className="w-4 h-4 text-warning" />}
                      {activity.type === 'view' && <Eye className="w-4 h-4 text-primary" />}
                      {activity.type === 'score' && <TrendingUp className="w-4 h-4 text-success" />}
                      {activity.type === 'message' && <MessageSquare className="w-4 h-4 text-purple-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">{activity.text}</p>
                      <p className="text-xs text-text-tertiary flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {activity.time}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-text-tertiary flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
