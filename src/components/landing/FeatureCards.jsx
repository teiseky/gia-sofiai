import React from 'react';
import { motion } from 'framer-motion';
import { Anchor, Eye, Compass, Sparkles } from 'lucide-react';
import HookPic from '../../assets/HookPic.png';
import RetentionPic from '../../assets/RetentionPic.png';
import ContentPic from '../../assets/ContentPic.png';

const features = [
  {
    title: "Hook & Attention",
    desc: "Your opening seconds decide if people stay or scroll — GIA shows what actually grabs attention and why.",
    placeholderColor: "from-pink-400 via-purple-400 to-indigo-400",
    image: HookPic
  },
  {
    title: "Audience & Retention Signals",
    desc: "See what your viewers connect with, when they drop off, and what keeps them watching longer.",
    placeholderColor: "from-yellow-200 via-emerald-200 to-blue-300",
    image: RetentionPic
  },
  {
    title: "Content Direction",
    desc: "Understand your strongest content style and get clear guidance on what to post next for better performance.",
    placeholderColor: "from-orange-300 via-rose-300 to-violet-400",
    image: ContentPic
  }
];

export default function FeatureCards() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-24">
      {/* Top Badge & Header */}
      <div className="flex flex-col items-center text-center mb-20">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Features</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 max-w-3xl">
          What does GIA provide?
        </h2>
      </div>

      {/* Structured Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.2 }}
            className="flex flex-col"
          >
            {/* Visual Container (The Frame) */}
            <div className={`aspect-square rounded-[2rem] p-4 bg-gradient-to-br ${feature.placeholderColor} mb-8 flex items-center justify-center relative overflow-hidden group shadow-lg`}>
              <div className="w-full h-full bg-white/10 rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center relative z-10 overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>

              {/* Subtle background glow effect */}
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
            </div>

            {/* Text Content (Placed Below) */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                {feature.title}
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-slate-500">
                {feature.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}