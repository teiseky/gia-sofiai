import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="font-bold text-xl tracking-tight text-text-main">
              GIA <span className="text-text-muted font-normal text-sm">by SOFI AI</span>
            </span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-sm font-medium text-text-main hover:text-primary-600 transition-colors">Home</a>
            <a href="#" className="text-sm font-medium text-text-muted hover:text-primary-600 transition-colors">About</a>
            <a href="#" className="text-sm font-medium text-text-muted hover:text-primary-600 transition-colors">Resources</a>
          </div>
          <div className="flex items-center">
            <Link 
              to="/setup" 
              className="px-6 py-2.5 rounded-full bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition-all hover:scale-105 shadow-md shadow-primary-500/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
