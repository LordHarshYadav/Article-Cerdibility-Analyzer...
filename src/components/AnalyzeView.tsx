import React, { useState } from 'react';
import { SAMPLE_ARTICLES } from '../data/samples';
import { SampleArticle, AnalysisResult } from '../types';
import { Sparkles, Globe, FileText, ArrowRight, Loader2, BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';

interface AnalyzeViewProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
  selectedSample?: SampleArticle | null;
}

export const AnalyzeView: React.FC<AnalyzeViewProps> = ({ onAnalysisComplete }) => {
  const [title, setTitle] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const loadingMessages = [
    "Extracting key factual claims and propositions...",
    "Analyzing linguistic tone, sensationalism, and loaded vocabulary...",
    "Cross-referencing claims against live web search grounding data...",
    "Evaluating source reputation and historical reliability...",
    "Generating comprehensive credibility breakdown report..."
  ];

  const handleSelectSample = (sample: SampleArticle) => {
    setTitle(sample.title);
    setSourceUrl(`https://${sample.source.toLowerCase().replace(/[^a-z]/g, '')}.com/article`);
    setText(sample.text);
    setError(null);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || text.trim().length < 15) {
      setError('Please provide at least 15 characters of article text for accurate NLP analysis.');
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep(0);

    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, sourceUrl, text })
      });

      const data = await res.json();
      clearInterval(interval);

      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze article.');
      }

      onAnalysisComplete(data);
    } catch (err: any) {
      clearInterval(interval);
      setError(err.message || 'An unexpected error occurred during analysis.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Hero Intro */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-stone-900 tracking-tight mb-3">
          Detect Misinformation & Verify Article Credibility
        </h1>
        <p className="text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
          Paste an article, news report, or blog post below. Veritas AI uses advanced natural language processing and live web search grounding to evaluate factual accuracy, emotional bias, and journalistic integrity.
        </p>
      </div>

      {/* Pre-loaded Samples Bar */}
      <div className="mb-8 bg-stone-50 border border-stone-200 rounded-xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-stone-700" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
              Quick Test: Load Sample Articles
            </h2>
          </div>
          <span className="text-xs text-stone-500">Test verified news, hoaxes, satire, or biased blogs instantly</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SAMPLE_ARTICLES.map((sample) => {
            const badgeColor =
              sample.category === 'Verified News'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : sample.category === 'Fake News / Hoax'
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : sample.category === 'Satire / Parody'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : 'bg-purple-50 text-purple-700 border-purple-200';

            return (
              <button
                key={sample.id}
                onClick={() => handleSelectSample(sample)}
                className="text-left bg-white border border-stone-200 hover:border-stone-400 p-3 rounded-lg transition-all shadow-xs hover:shadow-sm flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${badgeColor}`}>
                      {sample.category}
                    </span>
                  </div>
                  <h3 className="text-xs font-semibold text-stone-900 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                    {sample.title}
                  </h3>
                </div>
                <div className="mt-2 text-[10px] text-stone-400 flex items-center justify-between">
                  <span>{sample.source}</span>
                  <span className="text-stone-600 group-hover:translate-x-0.5 transition-transform flex items-center">
                    Load <ArrowRight className="w-3 h-3 ml-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Form */}
      <div className="bg-white border border-stone-200 rounded-xl shadow-xs overflow-hidden">
        <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h2 className="font-semibold text-sm">Article Analysis Workspace</h2>
          </div>
          <span className="text-xs text-stone-400">Powered by Gemini & Google Search Grounding</span>
        </div>

        <form onSubmit={handleAnalyze} className="p-6 space-y-5">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg flex items-start space-x-3 text-rose-800 text-sm">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Analysis Notice:</span> {error}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Article Title (Optional)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Scientists make groundbreaking discovery..."
                className="w-full px-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Source URL / Publication (Optional)
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://example.com/news-article"
                  className="w-full pl-9 pr-3.5 py-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Article Body Text <span className="text-rose-500">*</span>
              </label>
              <span className="text-xs text-stone-400">
                {text.length} characters ({text.split(/\s+/).filter(Boolean).length} words)
              </span>
            </div>
            <textarea
              rows={8}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste full article text, quote, or social media news excerpt here for deep NLP forensic analysis..."
              className="w-full px-3.5 py-3 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900 font-sans leading-relaxed resize-y"
            ></textarea>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-stone-100">
            <div className="text-xs text-stone-500 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Evaluates logical consistency, emotional rhetoric, and factual truth</span>
            </div>
            <button
              type="submit"
              disabled={loading || text.trim().length < 15}
              className="px-6 py-3 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white font-medium text-sm rounded-lg shadow-sm transition-all flex items-center space-x-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  <span>Analyzing Article...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Run Credibility Analysis</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Loading Modal / Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl text-center space-y-6 border border-stone-100">
            <div className="w-16 h-16 bg-stone-900 rounded-2xl mx-auto flex items-center justify-center text-emerald-400 shadow-lg relative">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Analyzing Credibility & Facts</h3>
              <p className="text-sm text-stone-600 h-12 flex items-center justify-center px-4 transition-all duration-300">
                {loadingMessages[loadingStep]}
              </p>
            </div>
            <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-500"
                style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-stone-400">Veritas AI NLP Engine in progress...</p>
          </div>
        </div>
      )}
    </div>
  );
};
