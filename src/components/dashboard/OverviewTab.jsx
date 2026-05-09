import React from 'react';
import { mockUser } from '../../data/mockData';
import { TrendingUp, Users, Heart, Eye, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';

// Mock data for the graphs
const performanceData = [
  { name: 'Mon', views: 4000, engagement: 240 },
  { name: 'Tue', views: 3000, engagement: 139 },
  { name: 'Wed', views: 2000, engagement: 980 },
  { name: 'Thu', views: 2780, engagement: 390 },
  { name: 'Fri', views: 1890, engagement: 480 },
  { name: 'Sat', views: 2390, engagement: 380 },
  { name: 'Sun', views: 3490, engagement: 430 },
];

export default function OverviewTab() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-10 pb-20 max-w-7xl mx-auto"
    >
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-text-main">
            Hello, {mockUser.name.split(' ')[0]} <span className="text-primary-500">.</span>
          </h1>
          <p className="text-lg text-text-muted font-medium mt-1">Here's your content performance pulse.</p>
        </div>
        <div className="text-xs font-mono uppercase tracking-widest text-text-muted bg-white/50 px-3 py-1 rounded-full border border-black/5 self-start">
          Update: May 9, 2026
        </div>
      </header>

      {/* Profile Spotlight Card */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-[2rem] bg-white border border-black/5 shadow-2xl shadow-black/5 p-8 flex flex-col md:flex-row items-center gap-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100/30 blur-[100px] -z-10 rounded-full" />

        <div className="relative">
          <img
            src={mockUser.profilePic}
            alt={mockUser.name}
            className="w-32 h-32 rounded-full object-cover shadow-xl grayscale-[20%] hover:grayscale-0 transition-all duration-500 ring-4 ring-white"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-text-main flex items-center justify-center md:justify-start gap-2">
            {mockUser.name}
          </h2>
          <p className="text-primary-600 font-medium mb-4">{mockUser.username}</p>
          <p className="text-text-muted max-w-lg leading-relaxed mb-6 italic">"{mockUser.bio}"</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Posts', value: mockUser.posts },
              { label: 'Followers', value: mockUser.followers },
              { label: 'Likes', value: mockUser.likes },
              { label: 'Shares', value: mockUser.shares },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-50/50 rounded-2xl p-3 border border-black/[0.03]">
                <div className="text-xl font-bold text-text-main">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-tighter text-text-muted font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Average Views Card */}
        <motion.div variants={itemVariants} className="glass-card group p-8 bg-white/80 border border-white hover:border-primary-200 transition-colors">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6" />
            </div>
            <div className="h-12 w-24">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <Area type="monotone" dataKey="views" stroke="#850E35" fill="#FCF5EE" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <p className="text-4xl font-black text-text-main tracking-tighter mb-1">{mockUser.averageViews}</p>
          <h3 className="text-sm font-bold uppercase tracking-wide text-text-main mb-3">Average Views</h3>
          <div className="flex items-start gap-2 text-xs text-text-muted leading-relaxed">
            <Info className="w-4 h-4 shrink-0 text-primary-400" />
            <p>The median number of unique users who viewed your content for more than 3 seconds over the last 30 days.</p>
          </div>
        </motion.div>

        {/* Engagement Rate Card */}
        <motion.div variants={itemVariants} className="glass-card group p-8 bg-white/80 border border-white hover:border-primary-200 transition-colors">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="h-12 w-24">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <Bar dataKey="engagement" fill="#850E35" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <p className="text-4xl font-black text-text-main tracking-tighter mb-1">{mockUser.engagementRate}</p>
          <h3 className="text-sm font-bold uppercase tracking-wide text-text-main mb-3">Engagement Rate</h3>
          <div className="flex items-start gap-2 text-xs text-text-muted leading-relaxed">
            <Info className="w-4 h-4 shrink-0 text-primary-400" />
            <p>Calculated as (Total Interactions / Total Reach) × 100. Measures how deeply your audience connects with your content.</p>
          </div>
        </motion.div>

        {/* Hook Score Card */}
        <motion.div variants={itemVariants} className="glass-card group p-8 bg-white/80 border-primary-100 border-2 hover:border-primary-300 transition-colors shadow-xl shadow-primary-500/5">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-primary-50 text-primary-600 rounded-2xl group-hover:scale-110 transition-transform">
              <Heart className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1 text-primary-600 font-bold text-sm">
              <span>+12%</span>
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-4xl font-black text-primary-600 tracking-tighter mb-1">{mockUser.hookScore}</p>
          <h3 className="text-sm font-bold uppercase tracking-wide text-text-main mb-3">Hook Score</h3>
          <div className="flex items-start gap-2 text-xs text-text-muted leading-relaxed">
            <Info className="w-4 h-4 shrink-0 text-primary-400" />
            <p>Percentage of viewers who stayed past the 2-second mark. A higher score indicates a stronger thumbnail and opening hook.</p>
          </div>
        </motion.div>
      </div>

      {/* Main Performance Chart */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-8 bg-white border border-black/5 shadow-sm"
      >
        <h3 className="text-xl font-bold text-text-main mb-6">Weekly Performance Trend</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#850E35" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#850E35" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area
                type="monotone"
                dataKey="views"
                stroke="#850E35"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorViews)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </motion.div>
  );
}