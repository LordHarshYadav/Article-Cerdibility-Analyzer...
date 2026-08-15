/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AnalyzeView } from './components/AnalyzeView';
import { ReportView } from './components/ReportView';
import { CompareView } from './components/CompareView';
import { HistoryView } from './components/HistoryView';
import { AnalysisResult } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'analyze' | 'report' | 'compare' | 'history'>('analyze');
  const [activeReport, setActiveReport] = useState<AnalysisResult | null>(null);
  const [savedReports, setSavedReports] = useState<AnalysisResult[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('veritas_saved_reports');
      if (stored) {
        setSavedReports(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved reports from localStorage', e);
    }
  }, []);

  const handleSaveReport = (report: AnalysisResult) => {
    if (savedReports.some((r) => r.id === report.id)) return;
    const updated = [report, ...savedReports];
    setSavedReports(updated);
    try {
      localStorage.setItem('veritas_saved_reports', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save report to localStorage', e);
    }
  };

  const handleDeleteReport = (id: string) => {
    const updated = savedReports.filter((r) => r.id !== id);
    setSavedReports(updated);
    try {
      localStorage.setItem('veritas_saved_reports', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update localStorage', e);
    }
  };

  const handleClearAllHistory = () => {
    setSavedReports([]);
    try {
      localStorage.removeItem('veritas_saved_reports');
    } catch (e) {
      console.error('Failed to clear localStorage', e);
    }
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setActiveReport(result);
    setActiveTab('report');
  };

  const handleSelectReportFromHistory = (report: AnalysisResult) => {
    setActiveReport(report);
    setActiveTab('report');
  };

  const isCurrentReportSaved = activeReport ? savedReports.some((r) => r.id === activeReport.id) : false;

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-sans selection:bg-stone-900 selection:text-white flex flex-col">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveReport={!!activeReport}
      />

      <main className="flex-1 pb-16">
        {activeTab === 'analyze' && (
          <AnalyzeView onAnalysisComplete={handleAnalysisComplete} />
        )}

        {activeTab === 'report' && activeReport && (
          <ReportView
            report={activeReport}
            onSaveReport={handleSaveReport}
            isSaved={isCurrentReportSaved}
          />
        )}

        {activeTab === 'compare' && <CompareView />}

        {activeTab === 'history' && (
          <HistoryView
            savedReports={savedReports}
            onSelectReport={handleSelectReportFromHistory}
            onDeleteReport={handleDeleteReport}
            onClearAll={handleClearAllHistory}
          />
        )}
      </main>

      <footer className="bg-white border-t border-stone-200 py-6 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>Veritas AI • Natural Language Processing Article Credibility Engine</span>
          <span>Powered by Gemini & Real-Time Google Search Grounding</span>
        </div>
      </footer>
    </div>
  );
}
