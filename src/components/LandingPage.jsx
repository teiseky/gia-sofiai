import React from 'react';
import Navbar from './landing/Navbar';
import HeroSection from './landing/HeroSection';
import FeatureCards from './landing/FeatureCards';
import AskGiaPreview from './landing/AskGiaPreview';
import HowItWorks from './landing/HowItWorks';
import PricingAndFAQ from './landing/PricingAndFAQ';
import Footer from './landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="flex flex-col items-center w-full">
        <HeroSection />
        <FeatureCards />
        <AskGiaPreview />
        <HowItWorks />
        <PricingAndFAQ />
      </main>
      <Footer />
    </div>
  );
}
