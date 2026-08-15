import React, { useState } from 'react';
import { GitCompare, Sparkles, Loader2, AlertCircle, CheckCircle } from 'lucide-react';

interface DiscrepancyItem {
  topic: string;
  articleAStated: string;
  articleBStated: string;
  analysis: string;
}

interface CompareResult {
  comparisonSummary: string;
  winner: string;
  discrepancies: DiscrepancyItem[];
}

export const CompareView: React.FC = () => {
  const [titleA, setTitleA] = useState('');
  const [articleA, setArticleA] = useState('');
  const [titleB, setTitleB] = useState('');
  const [articleB, setArticleB] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompareResult | null>(null);

  const handleCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleA.trim() || !articleB.trim()) {
      setError('Please provide text for both articles to perform a comparison.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ articleA, articleB, titleA, titleB })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to compare articles.');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred during comparison.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-stone-900 tracking-tight mb-2">Side-by-Side Article Comparison</h1>
        <p className="text-stone-600 max-w-2xl mx-auto text-sm">
          Compare two conflicting reports or coverage pieces on the same news event to detect narrative discrepancies, bias differences, and relative credibility.
        </p>
      </div>

      <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
        <form onSubmit={handleCompare} className="space-y-6">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg flex items-start space-x-3 text-rose-800 text-sm">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>{error}</div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Article A */}
            <div className="space-y-3 p-4 bg-stone-50 border border-stone-200 rounded-xl">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs font-bold flex items-center justify-center">A</span>
                <h3 className="font-bold text-stone-900 text-sm">Article / Source A</h3>
              </div>
              <input
                type="text"
                value={titleA}
                onChange={(e) => setTitleA(e.target.value)}
                placeholder="Title / Source A (e.g. Daily Chronicle)"
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm bg-white"
              />
              <textarea
                rows={6}
                value={articleA}
                onChange={(e) => setArticleA(e.target.value)}
                placeholder="Paste text for Article A..."
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm bg-white font-sans"
              />
            </div>

            {/* Article B */}
            <div className="space-y-3 p-4 bg-stone-50 border border-stone-200 rounded-xl">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs font-bold flex items-center justify-center">B</span>
                <h3 className="font-bold text-stone-900 text-sm">Article / Source B</h3>
              </div>
              <input
                type="text"
                value={titleB}
                onChange={(e) => setTitleB(e.target.value)}
                placeholder="Title / Source B (e.g. Independent Observer)"
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm bg-white"
              />
              <textarea
                rows={6}
                value={articleB}
                onChange={(e) => setArticleB(e.target.value)}
                placeholder="Paste text for Article B..."
                className="w-full px-3 py-2 border border-stone-300 rounded-lg text-sm bg-white font-sans"
              />
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={loading || !articleA.trim() || !articleB.trim()}
              className="px-8 py-3 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white font-medium text-sm rounded-lg shadow-sm transition-all flex items-center space-x-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  <span>Comparing Articles...</span>
                </>
              ) : (
                <>
                  <GitCompare className="w-4 h-4 text-emerald-400" />
                  <span>Run Comparative Analysis</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Comparison Results */}
      {result && (
        <div className="space-y-6">
          <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <h2 className="text-lg font-bold text-stone-900">Comparative Summary</h2>
              <div className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>More Credible: {result.winner}</span>
              </div>
            </div>
            <p className="text-stone-800 text-sm leading-relaxed">{result.comparisonSummary}</p>
          </div>

          <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-stone-900">Key Discrepancies & Contradictions</h2>
            <div className="space-y-4">
              {result.discrepancies?.map((item, idx) => (
                <div key={idx} className="border border-stone-200 rounded-lg p-4 bg-stone-50/50 space-y-3">
                  <h3 className="font-semibold text-stone-900 text-sm flex items-center">
                    <span className="w-2 h-2 rounded-full bg-stone-900 mr-2"></span>
                    {item.topic}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-white border border-stone-200 rounded-md">
                      <span className="font-bold text-stone-700 block mb-1">Article A Stated:</span>
                      <p className="text-stone-600">{item.articleAStated}</p>
                    </div>
                    <div className="p-3 bg-white border border-stone-200 rounded-md">
                      <span className="font-bold text-stone-700 block mb-1">Article B Stated:</span>
                      <p className="text-stone-600">{item.articleBStated}</p>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-md text-xs text-blue-900">
                    <span className="font-bold block mb-0.5">Discrepancy Analysis:</span>
                    {item.analysis}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
