import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetchArticles, useSummaries } from '../hooks/userArticles';

export default function Screen2Summaries() {
  const navigate = useNavigate();
  const { data: articles } = useFetchArticles();
  const { generate, getSummaryFromCache } = useSummaries();
  const [pending, setPending] = useState({});
  const processedRef = useRef(new Set());

  useEffect(() => {
    if (articles) {
      const toGenerate = articles.slice(0, 3).filter(article => {
        const cached = getSummaryFromCache(article.id);
        const alreadyProcessed = processedRef.current.has(article.id);
        return !cached && !alreadyProcessed && !pending[article.id];
      });
      
      if (toGenerate.length > 0) {
        // Mark as processed to prevent re-triggering
        toGenerate.forEach(article => {
          processedRef.current.add(article.id);
        });
        
        // Set all pending at once
        setPending(prev => ({
          ...prev,
          ...Object.fromEntries(toGenerate.map(a => [a.id, true]))
        }));
        
        // Generate all summaries
        toGenerate.forEach(article => {
          generate.mutateAsync(article).finally(() => {
            setPending(prev => {
              const updated = { ...prev };
              delete updated[article.id];
              return updated;
            });
          });
        });
      }
    }
  }, [articles, generate, getSummaryFromCache]);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-500 to-purple-600 px-4 py-5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-5 sm:mb-6 bg-white rounded-2xl px-5 py-6 sm:px-8 sm:py-8 shadow-2xl">
          <div className="inline-block bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold mb-3 sm:mb-4">
            Step 2 of 3
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 mb-1.5 sm:mb-2">
            🤖 AI Summaries
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Generating concise summaries with key takeaways...
          </p>
        </div>

        <button
          onClick={() => navigate('/feed')}
          className="block mx-auto mb-6 sm:mb-8 px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl text-sm font-semibold text-white shadow-lg bg-linear-to-r from-indigo-500 to-purple-600 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition"
        >
          View Feed →
        </button>

        <div className="flex flex-col gap-4 sm:gap-5">
          {articles?.map(article => {
            const cached = getSummaryFromCache(article.id);
            const loading = !!pending[article.id];

            return (
              <div
                key={article.id}
                className="bg-white rounded-2xl p-4 sm:p-6 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                <div className="mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-xl font-semibold text-gray-900 mb-1.5 sm:mb-2 leading-snug">
                    {article.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs md:text-sm text-gray-500">
                    <span className="font-medium text-indigo-600">
                      {article.source}
                    </span>
                    <span className="text-gray-400">{article.publishedAt}</span>
                  </div>
                </div>

                {loading && (
                  <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-sky-50 text-sky-700 text-xs sm:text-sm mb-3 sm:mb-4">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-indigo-100 border-t-indigo-500 rounded-full animate-spin" />
                    <span>⏳ Summarizing...</span>
                  </div>
                )}

                {cached && !loading && (
                  <div className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-gray-700 bg-gray-50 px-3 sm:px-4 py-3 rounded-lg border-l-4 border-indigo-500 mb-3 sm:mb-4">
                    {cached}
                  </div>
                )}

                <button
                  onClick={() => {
                    setPending(prev => ({ ...prev, [article.id]: true }));
                    generate.mutateAsync(article).finally(() => {
                      setPending(prev => {
                        const updated = { ...prev };
                        delete updated[article.id];
                        return updated;
                      });
                    });
                  }}
                  disabled={loading}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium shadow-md transition ${
                    loading
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed shadow-none'
                      : 'bg-linear-to-r from-indigo-500 to-violet-500 text-white hover:-translate-y-0.5 hover:shadow-lg'
                  }`}
                >
                  {cached ? '🔄 Regenerate' : '✨ Generate'} Summary
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}