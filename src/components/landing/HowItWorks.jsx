import React from 'react';
import { motion } from 'framer-motion';
import HowItWorksPic from '../../assets/HowItWorks.jpg';

const steps = [
  {
    num: "1",
    title: "Drop your handle",
    desc: "Give GIA your TikTok username and how many videos you want analyzed."
  },
  {
    num: "2",
    title: "GIA gets to work",
    desc: "She pulls your videos, reads your comments, and studies your metrics."
  },
  {
    num: "3",
    title: "Your report arrives in 24 hours",
    desc: "A clean dashboard + PDF breakdown with hook scores, video insights, audience signals, and comment themes."
  },
  {
    num: "4",
    title: "Post. grow. repeat.",
    desc: "Use your insights as a content roadmap."
  }
];

export default function HowItWorks() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-24">
      <div className="flex flex-col lg:flex-row gap-16 items-start">

        {/* Left Side: Visual/Image Placeholder */}
        <div className="w-full lg:w-1/2 lg:sticky lg:top-24">
          <div className="relative aspect-square md:aspect-video lg:aspect-square bg-gray-100 rounded-3xl overflow-hidden border border-gray-200">
            <img 
              src={HowItWorksPic} 
              alt="How GIA works" 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        {/* Right Side: Content List */}
        <div className="w-full lg:w-1/2">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How it works</h2>
            <p className="text-lg text-text-muted leading-relaxed">
              Simple. Fast. Built for creators. Drop your TikTok handle, and GIA turns your content into clear insights.
            </p>
          </div>

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6 group"
              >
                {/* Vertical Line & Icon Structure */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center text-xl font-bold transition-all group-hover:shadow-md">
                    {step.num}
                  </div>
                  {idx !== steps.length - 1 && (
                    <div className="w-px h-full bg-gray-200 mt-4" />
                  )}
                </div>

                {/* Text Content */}
                <div className="pb-8">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed max-w-md">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}