import React from 'react';
import { ShieldCheck, BarChart2, GitCompare, History, Sparkles } from 'lucide-react';

interface HeaderProps {
  activeTab: 'analyze' | 'report' | 'compare' | 'history';
  setActiveTab: (tab: 'analyze' | 'report' | 'compare' | 'history') => void;
  hasActiveReport: boolean;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, hasActiveReport }) => {
  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('analyze')}>
            <div className="w-10 h-10 rounded-xl bg-stone-900 flex items-center justify-center text-white shadow-md">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-stone-900 tracking-tight">Veritas</span>
                <span className="text-xs uppercase tracking-wider bg-stone-100 text-stone-700 font-semibold px-2 py-0.5 rounded-full border border-stone-200">
                  NLP Credibility Engine
                </span>
              </div>
              <p className="text-xs text-stone-500">Fake News & Misinformation Detection</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('analyze')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
                activeTab === 'analyze'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Analyze Article</span>
            </button>

            <button
              onClick={() => setActiveTab('report')}
              disabled={!hasActiveReport}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
                !hasActiveReport
                  ? 'opacity-40 cursor-not-allowed text-stone-400'
                  : activeTab === 'report'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>Credibility Report</span>
            </button>

            <button
              onClick={() => setActiveTab('compare')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
                activeTab === 'compare'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <GitCompare className="w-4 h-4" />
              <span>Batch Compare</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 ${
                activeTab === 'history'
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Saved Reports</span>
            </button>
          </nav>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden py-2 border-t border-stone-100 space-x-1 overflow-x-auto">
          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'analyze' ? 'bg-stone-900 text-white' : 'text-stone-600 bg-stone-50'
            }`}
          >
            Analyze
          </button>
          <button
            onClick={() => setActiveTab('report')}
            disabled={!hasActiveReport}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              !hasActiveReport ? 'opacity-40' : activeTab === 'report' ? 'bg-stone-900 text-white' : 'text-stone-600 bg-stone-50'
            }`}
          >
            Report
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'compare' ? 'bg-stone-900 text-white' : 'text-stone-600 bg-stone-50'
            }`}
          >
            Compare
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
              activeTab === 'history' ? 'bg-stone-900 text-white' : 'text-stone-600 bg-stone-50'
            }`}
          >
            History
          </button>
        </div>
      </div>
    </header>
  );
};
