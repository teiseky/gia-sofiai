import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 py-12 px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-bold text-2xl tracking-tight text-text-main">
            GIA <span className="text-text-muted font-normal text-sm">by SOFI AI</span>
          </span>
          <p className="text-sm text-text-muted max-w-xs">
            Your TikTok Analyst Intern. Turning content numbers into actionable human insights.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-text-main text-sm">Product</h4>
            <Link to="/setup" className="text-sm text-text-muted hover:text-primary-600 transition-colors">Features</Link>
            <Link to="/setup" className="text-sm text-text-muted hover:text-primary-600 transition-colors">Pricing</Link>
            <Link to="/setup" className="text-sm text-text-muted hover:text-primary-600 transition-colors">FAQ</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-text-main text-sm">Legal</h4>
            <a href="#" className="text-sm text-text-muted hover:text-primary-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-text-muted hover:text-primary-600 transition-colors">Terms of Service</a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-text-main text-sm">Connect</h4>
            <a href="#" className="text-sm text-text-muted hover:text-primary-600 transition-colors">TikTok</a>
            <a href="#" className="text-sm text-text-muted hover:text-primary-600 transition-colors">Instagram</a>
            <a href="#" className="text-sm text-text-muted hover:text-primary-600 transition-colors">Twitter</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} SOFI AI. All rights reserved.
        </p>
        <p className="text-xs text-gray-400 flex items-center gap-1">
          Built with <span className="text-primary-600">♥</span> for creators
        </p>
      </div>
    </footer>
  );
}
