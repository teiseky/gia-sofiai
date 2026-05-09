import React, { useState } from 'react';
import { mockVideos } from '../../data/mockData';
import { Activity, MessageCircle, Play, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VideosTab() {
  const [expandedId, setExpandedId] = useState(null);

  // Find the selected video for the modal
  const selectedVideo = mockVideos.find(v => v.id === expandedId);

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary-600 bg-primary-50 px-3 py-1 rounded-full mb-3 inline-block">
          Individual Breakdown
        </span>
        <h1 className="text-4xl font-black tracking-tight text-text-main mb-2">Video Audits</h1>
        <p className="text-text-muted max-w-2xl text-lg">
          High-fidelity analysis of viral content patterns. Each card represents a deep structural audit of social performance signals.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {mockVideos.map((video) => (
          <motion.div 
            key={video.id} 
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="glass-card flex flex-col group cursor-pointer overflow-hidden relative shadow-md hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary-100"
            onClick={() => setExpandedId(video.id)}
          >
            <div className="w-full aspect-[9/16] relative bg-gray-100">
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Play className="w-12 h-12 text-white/90 drop-shadow-lg" />
                <span className="absolute bottom-6 left-0 right-0 text-center text-white font-bold text-sm uppercase tracking-widest">
                  View Audit
                </span>
              </div>
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-text-main shadow-sm flex items-center gap-1">
                ★ {video.hookScore}
              </div>
            </div>
            <div className="p-5 bg-white flex flex-col flex-1 z-10 border-t border-gray-50">
              <h3 className="font-bold text-sm text-text-main line-clamp-2 mb-4 leading-snug">{video.title}</h3>
              <div className="flex items-center gap-4 text-xs font-medium text-text-muted mt-auto">
                <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-primary-500" /> {video.views}</span>
                <span className="flex items-center gap-1.5"><MessageCircle className="w-4 h-4 text-gray-400" /> {video.comments}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Deep Dive Modal */}
      <AnimatePresence>
        {expandedId && selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/40 backdrop-blur-md" onClick={() => setExpandedId(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="bg-gray-50 w-full max-w-5xl max-h-full overflow-y-auto rounded-3xl shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white/90 backdrop-blur-xl border-b border-gray-100 p-5 px-8 flex justify-between items-center z-10">
                <div>
                  <h2 className="font-black text-xl text-text-main">Structural Audit</h2>
                  <p className="text-sm text-text-muted truncate max-w-sm md:max-w-xl">{selectedVideo.title}</p>
                </div>
                <button 
                  onClick={() => setExpandedId(null)} 
                  className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Stats Column */}
                <div className="space-y-6">
                  <div>
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Hook Type</div>
                    <div className="text-primary-600 font-black text-2xl uppercase tracking-tight">{selectedVideo.hookType}</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Hook Score</div>
                      <div className="font-black text-2xl text-primary-600">★ {selectedVideo.hookScore}<span className="text-sm text-gray-300">/10</span></div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Eng. Rate</div>
                      <div className="font-black text-2xl text-text-main">{selectedVideo.engagementRate}%</div>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm grid grid-cols-2 gap-y-4 gap-x-2 text-sm">
                    <div className="text-text-muted font-medium">Views<br/><span className="font-black text-lg text-text-main">{selectedVideo.views}</span></div>
                    <div className="text-text-muted font-medium">Likes<br/><span className="font-black text-lg text-text-main">{selectedVideo.likes}</span></div>
                    <div className="text-text-muted font-medium">Shares<br/><span className="font-black text-lg text-text-main">{selectedVideo.shares}</span></div>
                    <div className="text-text-muted font-medium">Saves<br/><span className="font-black text-lg text-text-main">{selectedVideo.saves}</span></div>
                  </div>

                  <div className="space-y-3 text-sm bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex flex-col"><span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Psychological Trigger</span> <span className="font-bold text-text-main">{selectedVideo.trigger}</span></div>
                    <div className="w-full h-px bg-gray-50 my-2"></div>
                    <div className="flex flex-col"><span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Video Pacing</span> <span className="font-bold text-text-main">{selectedVideo.pacing}</span></div>
                  </div>
                </div>

                {/* Analysis Column */}
                <div className="md:col-span-2 space-y-6">
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Text Overlay</h4>
                    <p className="text-2xl font-black text-text-main leading-tight tracking-tight">"{selectedVideo.textOverlay}"</p>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Spoken Hook</h4>
                    <p className="text-lg text-text-main mb-6 font-medium italic">"{selectedVideo.spokenHook}"</p>
                    
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Visual Elements</h4>
                    <p className="text-sm font-medium text-primary-700 bg-primary-50 p-4 rounded-xl border border-primary-100/50 leading-relaxed">
                      {selectedVideo.visualElements}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Why It Works</h4>
                      <p className="text-sm font-medium text-text-muted leading-relaxed">{selectedVideo.whyItWorks}</p>
                    </div>
                    <div className="bg-primary-50 p-6 rounded-3xl border border-primary-100 shadow-sm">
                      <h4 className="text-xs font-black text-primary-600 uppercase tracking-widest mb-3">Improvement</h4>
                      <p className="text-sm font-bold text-primary-900 leading-relaxed">{selectedVideo.improvement}</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Comment Insights</h4>
                    <p className="text-sm font-medium text-text-muted leading-relaxed">{selectedVideo.commentInsights}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
