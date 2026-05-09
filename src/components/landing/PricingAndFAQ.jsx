import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const faqs = [
  {
    q: "What exactly does GIA analyze?",
    a: "GIA looks at your TikTok videos, hooks, captions, comments, and performance signals like views, saves, shares, and retention. Then it explains what actually caused your content to perform (or not perform) in a way you can act on."
  },
  {
    q: "Do I need a large following for GIA to work?",
    a: "No. GIA is built for all creators — from beginners posting their first videos to MSMEs and growing accounts. Even small datasets can reveal strong patterns in your content style and audience behavior."
  },
  {
    q: "How is GIA different from TikTok Analytics?",
    a: "TikTok shows you numbers. GIA explains why those numbers happened. Instead of just 'views and engagement,' you get hook breakdowns, audience behavior insights, content pattern detection, and clear 'what to post next' suggestions."
  },
  {
    q: "What do I need to provide to get started?",
    a: "Just your TikTok username or a video link. You can also choose how many videos you want analyzed depending on how deep you want the report to be."
  },
  {
    q: "How long does it take to get my report?",
    a: "Standard analysis takes up to 24 hours. This allows GIA to fully scan your content, comments, and performance trends instead of giving surface-level results."
  },
  {
    q: "Is the report easy to understand?",
    a: "Yes. Everything is written in human-readable insights — no technical dashboards or confusing metrics. You'll see clear explanations like why a video worked, what made people stay, and what to improve next."
  },
  {
    q: "Can GIA tell me what to post next?",
    a: "Yes. Each report includes a 'Post Next' section that gives you hook ideas, content direction, audience-aligned topics, and timing suggestions."
  }
];

const plans = [
  {
    name: "Starter",
    price: "₱3,500",
    frequency: "one-time report",
    desc: "Perfect if you just want to understand what's happening with your content.",
    features: [
      "10 video analysis",
      "Hook scoring + breakdown",
      "Comment sentiment insights",
      "3 video ideas tailored to your content",
      "Shareable story card (for posting or pitching)"
    ],
    cta: "Get Started"
  },
  {
    name: "Deep Dive",
    popular: true,
    price: "₱6,500",
    frequency: "one-time report",
    desc: "Best for creators who are serious about growth and consistency.",
    features: [
      "30 video analysis",
      "Full hook + comment deep dive",
      "GIA account performance score",
      "5 video ideas + ready-to-use hook scripts",
      "30-day content roadmap",
      "Shareable story card"
    ],
    cta: "Get Your Report"
  },
  {
    name: "Monthly",
    price: "₱12,000",
    frequency: "per month",
    desc: "For creators and MSMEs treating content like a real growth channel.",
    features: [
      "Weekly mini-reports",
      "Monthly full deep dive analysis",
      "Strategy calls with insights walkthrough",
      "Priority turnaround (faster reports)",
      "4 story cards per month",
      "Slack access to GIA (your analyst intern)"
    ],
    cta: "Subscribe Now"
  }
];

export default function PricingAndFAQ() {
  const [openFaq, setOpenFaq] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-24">
      {/* Pricing Section */}
      <section className="mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">Choose your plan</h2>
          <p className="text-text-muted">Start understanding your content today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`glass-card p-8 flex flex-col relative ${plan.popular ? 'border-primary-500 shadow-xl shadow-primary-500/10 scale-105 z-10' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-text-main mb-2">{plan.name}</h3>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-bold text-text-main">{plan.price}</span>
              </div>
              <span className="text-sm text-text-muted mb-6">{plan.frequency}</span>
              <p className="text-sm text-text-muted mb-8 pb-8 border-b border-gray-100 flex-1">{plan.desc}</p>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-text-main">
                    <Check className="w-5 h-5 text-primary-600 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate('/setup')}
                className={`w-full py-4 rounded-xl font-medium transition-colors ${plan.popular
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-gray-50 text-text-main hover:bg-gray-100'
                  }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">FAQs</h2>
          <p className="text-text-muted">Everything you need to know before using GIA.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-100 rounded-2xl overflow-hidden bg-white">
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span className="font-semibold text-text-main pr-8">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openFaq === idx ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 text-text-muted text-sm leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
