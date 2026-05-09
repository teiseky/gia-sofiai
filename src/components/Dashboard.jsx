import React, { useState } from 'react';
import { LayoutDashboard, MessageSquare, Video, FileText, Settings, LogOut } from 'lucide-react';
import OverviewTab from './dashboard/OverviewTab';
import AskGiaTab from './dashboard/AskGiaTab';
import VideosTab from './dashboard/VideosTab';
import ReportsTab from './dashboard/ReportsTab';
import { useNavigate } from 'react-router-dom';

const tabs = [
  { id: 'overview', name: 'Overview', icon: LayoutDashboard },
  { id: 'ask-gia', name: 'Ask GIA', icon: MessageSquare },
  { id: 'videos', name: 'Videos', icon: Video },
  { id: 'reports', name: 'Reports', icon: FileText }
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-[#F9FAFB]">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-full shrink-0">
        <div className="p-6 border-b border-gray-100">
          <span className="font-bold text-xl tracking-tight text-text-main cursor-pointer" onClick={() => navigate('/')}>
            GIA <span className="text-text-muted font-normal text-sm">by SOFI AI</span>
          </span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                  isActive 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-text-muted hover:bg-gray-50 hover:text-text-main'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
                {tab.name}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-text-muted hover:bg-gray-50 transition-all">
            <Settings className="w-5 h-5 text-gray-400" />
            Settings
          </button>
          <button 
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-text-muted hover:bg-red-50 hover:text-red-600 transition-all"
          >
            <LogOut className="w-5 h-5 text-gray-400" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#F9FAFB] p-8">
        <div className="max-w-6xl mx-auto h-full">
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'ask-gia' && <AskGiaTab />}
          {activeTab === 'videos' && <VideosTab />}
          {activeTab === 'reports' && <ReportsTab />}
        </div>
      </main>
    </div>
  );
}
