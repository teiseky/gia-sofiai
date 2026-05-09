import React from 'react';
import { mockVideos } from '../../data/mockData';
import { Download, Share2, Target, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReportsTab() {
  const bestVideo = mockVideos[1]; // Using the shock one as best

  const handleExportPDF = () => {
    alert("Exporting PDF Report... (Dummy Action)");
  };

  const handleGenerateWrapped = () => {
    alert("Generating Instagram Story Card... (Dummy Action)");
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-main mb-2">Strategy Report</h1>
          <p className="text-text-muted">Your actionable roadmap based on recent performance.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-text-main rounded-xl hover:bg-gray-50 transition-colors shadow-sm font-medium text-sm"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
          <div className="relative group">
            <button
              onClick={handleGenerateWrapped}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-xl hover:opacity-90 transition-opacity shadow-sm shadow-primary-500/30 font-medium text-sm"
            >
              <Share2 className="w-4 h-4" />
              Generate Wrapped
            </button>
            <div className="absolute top-full mt-2 right-0 w-64 p-3 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              <p className="text-xs text-text-muted">A ready-to-post Instagram story card with GIA summarizing your month. Your audience will want one too.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Best Video Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 glass-card p-6 flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/3 aspect-[9/16] rounded-xl overflow-hidden shrink-0 bg-gray-100">
            <img src={bestVideo.thumbnail} alt="Best Video" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span className="text-sm font-bold tracking-wider text-green-600 uppercase">Top Performing Video</span>
            </div>
            <h3 className="text-xl font-bold text-text-main mb-4 leading-tight">
              Hook: <span className="font-normal italic">"{bestVideo.textOverlay}"</span>
            </h3>
            <div className="bg-primary-50 p-5 rounded-2xl border border-primary-100 relative">
              <Sparkles className="absolute top-4 right-4 w-5 h-5 text-primary-300" />
              <h4 className="text-sm font-bold text-primary-700 mb-2">GIA Says:</h4>
              <p className="text-sm text-primary-900 leading-relaxed">
                This video achieved the highest views, shares, and bookmarks, indicating strong viral reach and perceived value, largely because its broad advice on self-improvement resonated deeply and validated viewers. The shock pacing interrupted the typical scrolling behavior perfectly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Next Video Direction */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 border-2 border-primary-100 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-6 h-6 text-primary-600" />
            <h3 className="font-bold text-lg text-text-main">Next Video — First 3s</h3>
          </div>

          <div className="space-y-6 flex-1">
            <div>
              <span className="text-xs font-bold text-primary-600 uppercase tracking-wider block mb-2">Say</span>
              <p className="text-lg font-bold text-text-main">"Ang Boring Mong Tao Pag Wala Kang Alam."</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Show</span>
              <p className="text-sm text-text-muted leading-relaxed">
                Creator with a confident, slightly challenging expression, overlaid with bold text: <span className="font-semibold text-text-main">'Ang Boring Mong Tao Pag Wala Kang Alam'</span> followed by a quick graphic of stagnant money.
              </p>
            </div>
          </div>

          <button className="w-full mt-6 py-3 bg-text-main text-white rounded-xl text-sm font-medium hover:bg-black transition-colors">
            Generate Full Script
          </button>
        </motion.div>

        {/* Ideal Formula & Strategy */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3 glass-card p-6 md:p-8">
          <h3 className="font-bold text-xl text-text-main mb-8 border-b border-gray-100 pb-4">Your Winning Formula</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h4 className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3">Ideal Hook Formula</h4>
              <p className="text-sm text-text-muted leading-relaxed">
                Start with a bold, relatable statement or rhetorical question that immediately challenges a common belief or identifies a deep pain point, then hint at a transformative solution within the first 3 seconds.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3">Visual Style</h4>
              <p className="text-sm text-text-muted leading-relaxed">
                Speak directly to the camera with expressive hand gestures in a clean setting. Complement with a prominent text overlay and occasionally incorporate dynamic visual cuts.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3">Emotional Trigger</h4>
              <div className="inline-block px-3 py-1 bg-primary-50 text-primary-700 font-medium text-sm rounded-full">
                Relatability & Shock
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-3">Posting Strategy</h4>
              <p className="text-sm text-text-muted leading-relaxed">
                Prioritize a content mix that addresses relatable personal growth challenges. Occasionally incorporate controversial takes to spark wider discussion and shares.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
