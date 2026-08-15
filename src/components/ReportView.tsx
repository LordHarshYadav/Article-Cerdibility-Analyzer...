import React from 'react';
import { AnalysisResult } from '../types';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  HelpCircle,
  ExternalLink,
  Bookmark,
  Printer,
  TrendingUp,
  Award,
  FileText
} from 'lucide-react';

interface ReportViewProps {
  report: AnalysisResult;
  onSaveReport: (report: AnalysisResult) => void;
  isSaved: boolean;
}

export const ReportView: React.FC<ReportViewProps> = ({ report, onSaveReport, isSaved }) => {
  const getVerdictStyle = (verdict: string) => {
    switch (verdict) {
      case 'Credible':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
          barColor: 'bg-emerald-500'
        };
      case 'Suspicious':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          icon: <AlertTriangle className="w-6 h-6 text-amber-600" />,
          barColor: 'bg-amber-500'
        };
      case 'Likely False':
        return {
          bg: 'bg-rose-50 text-rose-800 border-rose-200',
          icon: <ShieldAlert className="w-6 h-6 text-rose-600" />,
          barColor: 'bg-rose-500'
        };
      case 'Satire / Parody':
        return {
          bg: 'bg-purple-50 text-purple-800 border-purple-200',
          icon: <FileText className="w-6 h-6 text-purple-600" />,
          barColor: 'bg-purple-500'
        };
      default:
        return {
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          icon: <HelpCircle className="w-6 h-6 text-blue-600" />,
          barColor: 'bg-blue-500'
        };
    }
  };

  const verdictStyle = getVerdictStyle(report.verdict);

  const getClaimBadge = (verdict: string) => {
    switch (verdict) {
      case 'Verified':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Verified
          </span>
        );
      case 'Disputed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="w-3.5 h-3.5 mr-1 text-rose-600" /> Disputed
          </span>
        );
      case 'Misleading':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 mr-1 text-amber-600" /> Misleading
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-stone-100 text-stone-700 border border-stone-200">
            <HelpCircle className="w-3.5 h-3.5 mr-1 text-stone-500" /> Unverified
          </span>
        );
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Top Banner & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">Credibility Assessment Report</span>
            <span className="text-stone-300">•</span>
            <span className="text-xs text-stone-500">{new Date(report.timestamp).toLocaleDateString()}</span>
          </div>
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight">{report.title}</h1>
          {report.sourceUrl && (
            <p className="text-xs text-stone-500 mt-1 flex items-center">
              <span className="font-medium mr-1">Source:</span> {report.sourceUrl}
            </p>
          )}
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onSaveReport(report)}
            disabled={isSaved}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors flex items-center space-x-1.5 ${
              isSaved
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 cursor-default'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50 cursor-pointer'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-600 text-emerald-600' : ''}`} />
            <span>{isSaved ? 'Report Saved' : 'Save Report'}</span>
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Main Score & Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credibility Score Card */}
        <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-4">Credibility Index</h2>
            <div className="flex items-center justify-center my-4">
              <div className="relative w-36 h-36 flex items-center justify-center rounded-full border-8 border-stone-100 shadow-inner">
                <div className="text-center">
                  <span className="text-4xl font-extrabold text-stone-900">{report.credibilityScore}</span>
                  <span className="text-xs text-stone-400 block font-medium">/ 100</span>
                </div>
              </div>
            </div>
          </div>
          <div className={`p-3 rounded-lg border flex items-center space-x-3 ${verdictStyle.bg}`}>
            {verdictStyle.icon}
            <div>
              <span className="text-xs uppercase font-bold tracking-wider block">Verdict</span>
              <span className="text-sm font-bold">{report.verdict}</span>
            </div>
          </div>
        </div>

        {/* Executive Summary & Advice */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-xl p-6 shadow-xs flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">Executive Summary</h2>
            <p className="text-stone-800 text-sm leading-relaxed">{report.executiveSummary}</p>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-1 flex items-center">
              <Award className="w-4 h-4 mr-1.5 text-stone-900" /> Recommended Action for Readers
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">{report.suggestedAction}</p>
          </div>
        </div>
      </div>

      {/* Claims Verification Breakdown */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-stone-900">Extracted Claims & Fact-Check Verification</h2>
            <p className="text-xs text-stone-500">Breakdown of specific factual statements tested against real-world evidence</p>
          </div>
          <span className="text-xs bg-stone-100 text-stone-700 px-3 py-1 rounded-full font-medium border border-stone-200">
            {report.claims?.length || 0} Claims Analyzed
          </span>
        </div>

        <div className="space-y-4">
          {report.claims?.map((claimItem, index) => (
            <div key={index} className="border border-stone-200 rounded-lg p-4 hover:border-stone-300 transition-colors bg-stone-50/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <span className="font-semibold text-stone-900 text-sm">"{claimItem.claim}"</span>
                <div>{getClaimBadge(claimItem.verdict)}</div>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed mb-2">{claimItem.explanation}</p>
              {claimItem.factCheckSource && (
                <div className="text-[11px] text-stone-500 flex items-center">
                  <span className="font-medium mr-1">Verification Basis:</span> {claimItem.factCheckSource}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bias, Sensationalism & Linguistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bias Metrics */}
        <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs space-y-5">
          <h2 className="text-base font-bold text-stone-900">Bias & Linguistic Tone</h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-stone-600">Sensationalism Index</span>
                <span className="text-stone-900">{report.bias?.sensationalismScore}%</span>
              </div>
              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full ${report.bias?.sensationalismScore > 60 ? 'bg-rose-500' : report.bias?.sensationalismScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${report.bias?.sensationalismScore}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-stone-600">Loaded / Emotional Vocabulary</span>
                <span className="text-stone-900">{report.bias?.loadedLanguageScore}%</span>
              </div>
              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full ${report.bias?.loadedLanguageScore > 60 ? 'bg-rose-500' : report.bias?.loadedLanguageScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${report.bias?.loadedLanguageScore}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-stone-600">Clickbait Headline Exaggeration</span>
                <span className="text-stone-900">{report.bias?.clickbaitHeadlineScore}%</span>
              </div>
              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full ${report.bias?.clickbaitHeadlineScore > 60 ? 'bg-rose-500' : report.bias?.clickbaitHeadlineScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${report.bias?.clickbaitHeadlineScore}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-stone-50 border border-stone-200 rounded-lg">
              <span className="text-[10px] uppercase font-semibold text-stone-500 block">Political Leaning</span>
              <span className="text-xs font-bold text-stone-900 mt-0.5 block">{report.bias?.politicalLeaning}</span>
            </div>
            <div className="p-3 bg-stone-50 border border-stone-200 rounded-lg">
              <span className="text-[10px] uppercase font-semibold text-stone-500 block">Emotional Tone</span>
              <span className="text-xs font-bold text-stone-900 mt-0.5 block">{report.bias?.emotionalTone}</span>
            </div>
          </div>
        </div>

        {/* Red Flags & Positive Indicators */}
        <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs space-y-5">
          <h2 className="text-base font-bold text-stone-900">Journalistic Indicators</h2>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-2.5 flex items-center">
              <ShieldAlert className="w-4 h-4 mr-1.5" /> Red Flags & Fallacies Detected ({report.bias?.redFlags?.length || 0})
            </h3>
            <ul className="space-y-1.5">
              {report.bias?.redFlags?.map((flag, idx) => (
                <li key={idx} className="text-xs text-stone-700 bg-rose-50/50 border border-rose-100 p-2 rounded-md flex items-start space-x-2">
                  <span className="text-rose-600 font-bold">•</span>
                  <span>{flag}</span>
                </li>
              ))}
              {(!report.bias?.redFlags || report.bias.redFlags.length === 0) && (
                <li className="text-xs text-stone-500 italic">No major red flags detected.</li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2.5 flex items-center">
              <CheckCircle className="w-4 h-4 mr-1.5" /> Positive Journalistic Markers ({report.bias?.positiveIndicators?.length || 0})
            </h3>
            <ul className="space-y-1.5">
              {report.bias?.positiveIndicators?.map((ind, idx) => (
                <li key={idx} className="text-xs text-stone-700 bg-emerald-50/50 border border-emerald-100 p-2 rounded-md flex items-start space-x-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{ind}</span>
                </li>
              ))}
              {(!report.bias?.positiveIndicators || report.bias.positiveIndicators.length === 0) && (
                <li className="text-xs text-stone-500 italic">None noted.</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Source & Author Reliability */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-stone-900">Source & Author Reliability</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg">
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block mb-1">Estimated Domain Reputation</span>
            <span className="text-sm font-bold text-stone-900">{report.sourceCredibility?.estimatedDomainReputation}</span>
          </div>
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg">
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block mb-1">Historical Accuracy Score</span>
            <span className="text-sm font-bold text-stone-900">{report.sourceCredibility?.historicalAccuracyScore} / 100</span>
          </div>
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg">
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block mb-1">Editorial Standards</span>
            <span className="text-xs font-medium text-stone-800">{report.sourceCredibility?.peerReviewOrEditorialStandards}</span>
          </div>
        </div>
        <p className="text-xs text-stone-600 bg-stone-50 p-3 rounded-lg border border-stone-200">
          <span className="font-semibold text-stone-800">Author / Publication Profile:</span> {report.sourceCredibility?.authorProfileAnalysis}
        </p>
      </div>

      {/* Grounding Sources */}
      {report.searchSources && report.searchSources.length > 0 && (
        <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-stone-900 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-stone-700" /> Real-Time Web Search Grounding Sources
          </h2>
          <p className="text-xs text-stone-500">Live web references retrieved during factual cross-referencing:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {report.searchSources.map((source, idx) => (
              <a
                key={idx}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-stone-50 border border-stone-200 hover:border-stone-400 rounded-lg flex items-center justify-between group transition-all"
              >
                <span className="text-xs font-medium text-stone-800 truncate pr-2 group-hover:text-emerald-700">
                  {source.title}
                </span>
                <ExternalLink className="w-4 h-4 text-stone-400 shrink-0 group-hover:text-emerald-700" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
