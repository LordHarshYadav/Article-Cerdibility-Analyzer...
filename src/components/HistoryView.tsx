import React from 'react';
import { AnalysisResult } from '../types';
import { History, ShieldCheck, ShieldAlert, AlertTriangle, Trash2, ArrowRight, BookOpen } from 'lucide-react';

interface HistoryViewProps {
  savedReports: AnalysisResult[];
  onSelectReport: (report: AnalysisResult) => void;
  onDeleteReport: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ savedReports, onSelectReport, onDeleteReport, onClearAll }) => {
  const getVerdictBadge = (verdict: string) => {
    switch (verdict) {
      case 'Credible':
        return <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">Credible</span>;
      case 'Suspicious':
        return <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full font-semibold">Suspicious</span>;
      case 'Likely False':
        return <span className="text-xs bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full font-semibold">Likely False</span>;
      case 'Satire / Parody':
        return <span className="text-xs bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-0.5 rounded-full font-semibold">Satire</span>;
      default:
        return <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full font-semibold">Opinion</span>;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">Saved Credibility Reports</h1>
          <p className="text-stone-600 text-sm">Access your previously analyzed articles and saved fact-checking reports.</p>
        </div>
        {savedReports.length > 0 && (
          <button
            onClick={onClearAll}
            className="px-3 py-1.5 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 text-xs font-medium rounded-lg transition-colors flex items-center space-x-1.5 cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5 text-stone-500" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {savedReports.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-12 text-center space-y-3">
          <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
            <History className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-stone-800">No saved reports yet</h2>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            When you analyze articles in the workspace, you can save their reports here for future reference.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {savedReports.map((report) => (
            <div
              key={report.id}
              className="bg-white border border-stone-200 hover:border-stone-400 p-5 rounded-xl shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center space-x-3">
                  {getVerdictBadge(report.verdict)}
                  <span className="text-xs text-stone-400">Score: {report.credibilityScore}/100</span>
                  <span className="text-stone-300">•</span>
                  <span className="text-xs text-stone-400">{new Date(report.timestamp).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-stone-900 text-base group-hover:text-emerald-700 transition-colors">
                  {report.title}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-1">{report.executiveSummary}</p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <button
                  onClick={() => onSelectReport(report)}
                  className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-medium transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <span>View Report</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onDeleteReport(report.id)}
                  className="p-2 border border-stone-200 hover:bg-rose-50 hover:border-rose-200 text-stone-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                  title="Delete Report"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
