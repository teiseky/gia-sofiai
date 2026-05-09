import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const chatDemo = [
  { role: 'user', text: "Why did my video flop?" },
  { role: 'gia', text: "Your hook didn't create immediate curiosity. Most viewers left within the first 3 seconds." },
  { role: 'user', text: "What should I post next?" },
  { role: 'gia', text: "Try opinion-based hooks. Your audience responds strongly to relatable frustration content." },
  { role: 'user', text: "What content works best for me?" },
  { role: 'gia', text: "Relatable + opinion-driven videos consistently outperform educational posts." }
];

export default function AskGiaPreview() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 bg-gray-50/50 rounded-3xl my-12 border border-gray-100">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>

          <h2 className="text-4xl md:text-5xl font-bold text-text-main mb-6 text-balance">
            Talk to GIA Like Your <br/>TikTok Analyst Intern
          </h2>
          <p className="text-lg text-text-muted mb-10 text-balance max-w-md">
            Stop guessing. Ask direct questions about your performance and get actionable, human-readable advice instantly.
          </p>
          <Link 
            to="/setup"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary-600 text-white font-medium hover:bg-primary-700 transition-all hover:scale-105 shadow-lg shadow-primary-500/25"
          >
            <MessageSquare className="w-5 h-5" />
            Start Chatting with GIA
          </Link>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 md:p-8 flex flex-col gap-6"
        >
          {chatDemo.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.3 }}
              className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
            >
              <span className="text-xs font-medium text-gray-400 mb-1 px-1">
                {msg.role === 'user' ? 'You' : 'GIA'}
              </span>
              <div className={`p-4 rounded-2xl text-sm md:text-base ${
                msg.role === 'user' 
                  ? 'bg-gray-100 text-text-main rounded-tr-sm' 
                  : 'bg-primary-50 text-primary-900 border border-primary-100 rounded-tl-sm'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
