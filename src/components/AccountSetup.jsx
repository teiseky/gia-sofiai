import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, Check } from 'lucide-react';

const plans = [
  {
    id: 'starter',
    name: "Starter",
    price: "₱3,500",
    frequency: "one-time report",
    features: [
      "10 video analysis",
      "Hook scoring + breakdown",
      "Comment sentiment",
      "3 video ideas",
      "Shareable story card"
    ],
    cta: "Get Started"
  },
  {
    id: 'deepdive',
    name: "Deep Dive",
    popular: true,
    price: "₱6,500",
    frequency: "one-time report",
    features: [
      "30 video analysis",
      "Full hook + comment deep dive",
      "GIA account score",
      "5 video ideas + hook scripts",
      "30-day content roadmap",
      "Shareable story card"
    ],
    cta: "Get Your Report"
  },
  {
    id: 'monthly',
    name: "Monthly",
    price: "₱12,000",
    frequency: "per month",
    features: [
      "Weekly mini-reports",
      "Monthly full deep dive",
      "Strategy calls included",
      "Priority turnaround",
      "4 story cards/month",
      "Slack access to GIA"
    ],
    cta: "Let's Talk"
  }
];

export default function AccountSetup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 lg:px-8 flex flex-col justify-center font-sans">
      <div className="max-w-7xl mx-auto w-full">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Choose your plan</h2>
              <p className="text-gray-500 text-lg">Select a plan to start your GIA analysis.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
              {plans.map((plan) => (
                <motion.div
                  key={plan.id}
                  whileHover={{ y: -12 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onClick={() => handleSelectPlan(plan)}
                  className={`group cursor-pointer bg-white rounded-3xl p-8 flex flex-col relative border-2 transition-colors duration-300 
                    ${plan.popular
                      ? 'border-primary-600 shadow-xl shadow-primary-500/10 z-10'
                      : 'border-transparent hover:border-gray-200 shadow-sm'
                    }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-xl font-extrabold text-gray-900 mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-gray-900">{plan.price}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-500 mt-1">{plan.frequency}</p>
                  </div>

                  {/* flex-1 ensures the list expands, pushing the button to the bottom */}
                  <ul className="space-y-4 mb-8 flex-1 border-t border-gray-50 pt-6">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600 leading-tight">
                        <Check className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-300 ${plan.popular
                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-200 group-hover:bg-primary-700'
                        : 'bg-gray-50 text-gray-900 group-hover:bg-gray-100'
                      }`}
                  >
                    {plan.cta}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl mx-auto"
          >
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to plans
            </button>

            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">Meet GIA</h2>
              <p className="mt-2 text-base text-gray-500 font-medium italic">Your TikTok Analyst Intern</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {/* Form Section */}
              <div className="md:col-span-3 bg-white py-8 px-8 shadow-xl shadow-gray-200/50 rounded-3xl border border-gray-100">
                {isSubmitting ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center h-full">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="w-16 h-16 rounded-full border-4 border-gray-100 border-t-primary-600 mb-6"
                    />
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-lg font-bold text-gray-900 mb-2"
                    >
                      GIA is analyzing your content...
                    </motion.p>
                    <div className="h-6 overflow-hidden relative w-full flex justify-center text-sm font-medium text-gray-500">
                      <motion.div
                        animate={{ y: [0, -24, -48, -72] }}
                        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                        className="flex flex-col"
                      >
                        <span className="h-6 leading-6">Deconstructing visual hooks...</span>
                        <span className="h-6 leading-6">Analyzing sentiment in comments...</span>
                        <span className="h-6 leading-6">Comparing engagement to benchmarks...</span>
                        <span className="h-6 leading-6">Preparing your readable insights report...</span>
                      </motion.div>
                    </div>
                  </div>
                ) : (
                  <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">Full Name</label>
                        <input type="text" required className="mt-1 block w-full rounded-xl border border-gray-200 px-4 py-3.5 placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="Sophia Sy" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">Email Address</label>
                        <input type="email" required className="mt-1 block w-full rounded-xl border border-gray-200 px-4 py-3.5 placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="sophia@example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">Password</label>
                        <input type="password" required className="mt-1 block w-full rounded-xl border border-gray-200 px-4 py-3.5 placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="••••••••" />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-50">
                      <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">TikTok Profile or Video Link</label>
                      <p className="text-xs text-gray-500 mt-1 mb-4">GIA will analyze your hooks, audience behavior, and retention patterns.</p>
                      <input type="text" required className="block w-full rounded-xl border border-gray-200 px-4 py-3.5 placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="https://tiktok.com/@peng.mendoza" />
                    </div>

                    <button
                      type="submit"
                      className="mt-6 flex w-full justify-center items-center gap-2 rounded-xl bg-gray-900 px-4 py-4 text-sm font-bold text-white shadow-lg hover:bg-black hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      <Sparkles className="w-4 h-4" />
                      Start Analysis
                    </button>
                  </form>
                )}
              </div>

              {/* Summary Section */}
              <div className="md:col-span-2">
                <div className="bg-primary-50 rounded-3xl p-8 border border-primary-100 sticky top-6">
                  <div className="flex justify-between items-start mb-6 pb-6 border-b border-primary-200/50">
                    <div>
                      <h3 className="font-black text-gray-900 text-lg uppercase tracking-tight">{selectedPlan?.name} Plan</h3>
                      <p className="text-sm font-bold text-primary-700">{selectedPlan?.frequency}</p>
                    </div>
                    <span className="font-black text-2xl text-primary-700">{selectedPlan?.price}</span>
                  </div>

                  <h4 className="text-sm font-black text-gray-900 mb-4 uppercase tracking-widest">Included:</h4>
                  <ul className="space-y-4">
                    {selectedPlan?.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm font-medium text-primary-900/80">
                        <Check className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}