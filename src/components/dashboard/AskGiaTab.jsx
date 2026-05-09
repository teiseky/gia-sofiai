import React, { useState, useEffect, useRef } from 'react';
import { mockUser } from '../../data/mockData'; // Removed mockChatHistory
import { Send, Sparkles, User, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AskGiaTab() {
  const [messages, setMessages] = useState([]); // Start with empty array
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e, text = null) => {
    if (e) e.preventDefault();
    const messageContent = text || input;
    if (!messageContent.trim() || isTyping) return;

    const userMessage = { role: 'user', content: messageContent };
    setMessages((prev) => [...prev, userMessage]);
    if (!text) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'gia',
          content: "I'm looking into your latest content performance now. Based on your recent views, I'd recommend focusing on your first 3 seconds."
        },
      ]);
    }, 1500);
  };

  const suggestions = [
    "Why did my last video flop?",
    "What should I post next?",
    "Analyze my hooks",
    "How is my engagement?"
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] max-w-4xl mx-auto w-full">
      {/* --- Chat Container --- */}
      <div className="flex-1 flex flex-col min-h-0 bg-white/50 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-sm overflow-hidden">

        {/* Messages Area / Welcome Screen */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.length === 0 ? (
            /* --- Empty State: Welcome Screen --- */
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-16 h-16 flex items-center justify-center mb-4">
                <Sparkles className="w-10 h-10 text-primary-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                Hi, {mockUser.name.split(' ')[0]}
              </h1>
              <p className="text-gray-500 mt-3 text-lg max-w-md">
                I'm <span className="font-semibold text-primary-600">GIA</span>. I've analyzed your recent posts. Ask me anything about your strategy.
              </p>
            </div>
          ) : (
            /* --- Active Chat Messages --- */
            messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'text-gray-900' : 'text-primary-600'
                  }`}>
                  {msg.role === 'user' ? <User className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
                </div>

                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                      ? 'bg-gray-900 text-white rounded-tr-none'
                      : 'bg-white border border-gray-100 shadow-sm text-gray-800 rounded-tl-none'
                    }`}>
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))
          )}

          {isTyping && (
            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center shrink-0 text-primary-600">
                <Bot className="w-6 h-6" />
              </div>
              <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-tl-none">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </span>
              </div>
            </div>
          )}
        </div>

        {/* --- Input Area --- */}
        <div className="p-4 bg-white/80 border-t border-gray-100">
          <div className="max-w-3xl mx-auto">
            {/* Suggestions Table-like Card layout */}
            <div className="mb-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(null, suggestion)}
                  className="whitespace-nowrap px-4 py-2 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-xl hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 transition-all shadow-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Form Input */}
            <form onSubmit={handleSend} className="relative group">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask GIA about your hooks, audience..."
                className="w-full pl-6 pr-14 py-4 rounded-2xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all shadow-inner"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-gray-900 text-white rounded-xl hover:bg-primary-600 disabled:bg-gray-300 transition-all shadow-md"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}