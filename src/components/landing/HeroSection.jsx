import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Heart
} from 'lucide-react';

import HeroPic from '../../assets/HeroPic.png';

export default function HeroSection() {
  const navigate = useNavigate();

  const handlePasteLink = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('searchQuery');

    // Navigating to setup and passing the input value via state
    navigate('/setup', { state: { query } });
  };

  // Animation variants for floating icons
  const floatVariant = (delay = 0) => ({
    initial: { y: 0 },
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }
    }
  });

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-white pt-32 pb-24 flex flex-col items-center text-center">

      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-100 rounded-full blur-[120px] opacity-60" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary-50 rounded-full blur-[120px] opacity-70" />

      {/* Floating Icons Container */}
      <div className="absolute inset-0 pointer-events-none">
        {/* TikTok Icon */}
        <motion.div
          variants={floatVariant(0)} initial="initial" animate="animate"
          className="absolute top-[20%] left-[15%] p-4 bg-white rounded-2xl shadow-xl shadow-gray-200/50 hidden md:block"
        >
          <div className="w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-black"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
          </div>
        </motion.div>

        {/* Analytics Icons */}
        <motion.div
          variants={floatVariant(1)} initial="initial" animate="animate"
          className="absolute top-[45%] left-[10%] p-4 bg-white rounded-2xl shadow-xl shadow-gray-200/50 hidden md:block"
        >
          <BarChart3 className="w-6 h-6 text-primary-600" />
        </motion.div>

        <motion.div
          variants={floatVariant(0.5)} initial="initial" animate="animate"
          className="absolute top-[15%] right-[15%] p-4 bg-white rounded-2xl shadow-xl shadow-gray-200/50 hidden md:block"
        >
          <TrendingUp className="w-6 h-6 text-green-500" />
        </motion.div>

        <motion.div
          variants={floatVariant(1.5)} initial="initial" animate="animate"
          className="absolute top-[50%] right-[10%] p-4 bg-white rounded-2xl shadow-xl shadow-gray-200/50 hidden md:block"
        >
          <Heart className="w-6 h-6 text-red-500" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-4xl px-6"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8 text-balance">
          Your TikTok Analytics, <br /><span className="text-primary-600">Explained by AI</span>
        </h1>

        <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto text-balance">
          GIA helps you understand why your content performs — or you can just ask what to improve instantly.
        </p>

        {/* Search Form: Supports Username or Link */}
        <form
          onSubmit={handlePasteLink}
          className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-20 p-2 bg-white/60 backdrop-blur-md rounded-[2rem] border border-white shadow-2xl shadow-primary-100/50"
        >
          <input
            name="searchQuery"
            type="text"
            placeholder="@username or paste video link..."
            className="flex-1 px-8 py-4 rounded-full bg-transparent focus:outline-none text-base"
            required
            pattern="^(@|http|www|tiktok).*$"
            title="Please enter a TikTok @username or a valid video link"
          />
          <button
            type="submit"
            className="px-10 py-4 rounded-full bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/25 hover:scale-105 whitespace-nowrap"
          >
            Analyze Now
          </button>
        </form>
      </motion.div>

      {/* Dashboard Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="w-full max-w-5xl px-6 relative"
      >
        <div className="relative rounded-2xl overflow-hidden border-[8px] border-white shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent z-10 pointer-events-none" />
          <img
            src={HeroPic}
            alt="Dashboard Preview"
            className="w-full object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}