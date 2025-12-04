import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import ArticleModal from './ArticleModal';
import { useFetchArticles, useSummaries } from '../hooks/userArticles';

export default function Screen3Feed() {
  const { data: articles } = useFetchArticles();
  const { getSummaryFromCache, generate } = useSummaries();
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [pending, setPending] = useState({});
  const containerRef = useRef(null);
  const startYRef = useRef(0);
  const refreshingRef = useRef(false);
  const pageSize = 4;

  // Memoize paged articles to prevent recreation on every render
  const paged = useMemo(() => {
    if (!articles) return [];
    return articles.slice(page * pageSize, (page + 1) * pageSize);
  }, [articles, page, pageSize]);

  const totalPages = useMemo(() => {
    if (!articles) return 0;
    return Math.ceil(articles.length / pageSize);
  }, [articles, pageSize]);

  const isRefreshing = Object.keys(pending).length > 0;

  // Stable handleRefresh that doesn't depend on paged
  const handleRefresh = useCallback(() => {
    if (refreshingRef.current || !articles) return;
    
    refreshingRef.current = true;
    
    // Get current page articles
    const currentPaged = articles.slice(page * pageSize, (page + 1) * pageSize);
    
    // Set all pending at once
    const newPending = {};
    currentPaged.forEach(article => {
      newPending[article.id] = true;
    });
    setPending(newPending);

    // Generate all summaries
    const refreshPromises = currentPaged.map(article =>
      generate.mutateAsync(article).catch(err => {
        console.error('Failed to generate summary:', err);
      })
    );

    Promise.all(refreshPromises).finally(() => {
      setPending({});
      refreshingRef.current = false;
    });
  }, [articles, page, pageSize, generate]);

  // Stable generate handler
  const handleGenerateSummary = useCallback((article) => {
    setPending(prev => ({ ...prev, [article.id]: true }));
    generate.mutateAsync(article)
      .catch(err => {
        console.error('Failed to generate summary:', err);
      })
      .finally(() => {
        setPending(prev => {
          const updated = { ...prev };
          delete updated[article.id];
          return updated;
        });
      });
  }, [generate]);

  // Pull-to-refresh handlers - stable dependencies
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let localPullDistance = 0;

    const handleTouchStart = (e) => {
      if (container.scrollTop === 0) {
        startYRef.current = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      if (container.scrollTop === 0 && startYRef.current > 0) {
        const currentY = e.touches[0].clientY;
        const distance = Math.max(0, currentY - startYRef.current);
        if (distance > 0) {
          localPullDistance = Math.min(distance, 100);
          setPullDistance(localPullDistance);
        }
      }
    };

    const handleTouchEnd = () => {
      const shouldRefresh = localPullDistance > 50;
      setPullDistance(0);
      startYRef.current = 0;
      localPullDistance = 0;

      if (shouldRefresh && !refreshingRef.current) {
        handleRefresh();
      }
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleRefresh]);

  if (!articles) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 px-4 py-5 flex items-center justify-center">
        <div className="flex flex-col items-center gap-5 text-white">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
          <p className="text-base">Loading feed...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 px-4 py-5 overflow-y-auto"
      ref={containerRef}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-5 sm:mb-6 bg-white rounded-2xl px-5 py-6 sm:px-8 sm:py-8 shadow-2xl">
          <div className="inline-block bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold mb-3 sm:mb-4">
            Step 3 of 3
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 mb-1.5 sm:mb-2">
            🏥 Daily Health Feed
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Your personalized health news digest
          </p>
        </div>

        {pullDistance > 0 && (
          <div
            className="text-center text-white text-xs sm:text-sm font-medium py-1.5"
            style={{ transform: `translateY(${Math.min(pullDistance, 80)}px)` }}
          >
            {pullDistance > 50 ? 'Release to refresh' : 'Pull to refresh'}
          </div>
        )}

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 rounded-xl text-sm font-semibold text-white shadow-lg bg-gradient-to-r from-amber-400 to-amber-600 mb-6 sm:mb-8 transition ${
            isRefreshing
              ? 'opacity-70 cursor-not-allowed'
              : 'hover:-translate-y-0.5 hover:shadow-xl'
          }`}
        >
          {isRefreshing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Refreshing...
            </>
          ) : (
            <>🔄 Refresh Summaries</>
          )}
        </button>

        <div className="flex flex-col gap-4 sm:gap-5 mb-6 sm:mb-8">
          {paged.map(article => {
            const summary = getSummaryFromCache(article.id);
            const isGenerating = !!pending[article.id];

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
                    <span className="text-gray-400">{article.publishedAt}</span>
                    <span className="font-medium text-indigo-600">
                      {article.source}
                    </span>
                  </div>
                </div>

                {summary ? (
                  <div className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-gray-700 bg-gray-50 px-3 sm:px-4 py-3 rounded-lg border-l-4 border-emerald-500 mb-3 sm:mb-4">
                    {summary}
                  </div>
                ) : (
                  <div className="text-center px-3 sm:px-4 py-3 sm:py-4 bg-gray-50 rounded-lg mb-3 sm:mb-4">
                    <p className="text-xs sm:text-sm text-gray-400 mb-2 sm:mb-3">
                      No summary available
                    </p>
                    <button
                      onClick={() => handleGenerateSummary(article)}
                      disabled={isGenerating}
                      className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium shadow-md transition ${
                        isGenerating
                          ? 'bg-indigo-300 text-white cursor-not-allowed opacity-70'
                          : 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white hover:-translate-y-0.5 hover:shadow-lg'
                      }`}
                    >
                      {isGenerating ? 'Generating...' : '✨ Generate Summary'}
                    </button>
                  </div>
                )}

                <button
                  onClick={() => setSelected(article)}
                  className="w-full mt-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-700 shadow-md hover:-translate-y-0.5 hover:shadow-lg transition"
                >
                  Read More →
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white px-4 sm:px-5 py-3 sm:py-4 rounded-2xl shadow-md text-xs sm:text-sm">
          <button
            disabled={page === 0}
            onClick={() => setPage(p => p - 1)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold shadow-md transition w-full sm:w-auto ${
              page === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:-translate-y-0.5 hover:shadow-lg'
            }`}
          >
            ← Previous
          </button>

          <span className="text-sm font-medium text-gray-500">
            Page {page + 1} of {totalPages}
          </span>

          <button
            disabled={(page + 1) * pageSize >= articles.length}
            onClick={() => setPage(p => p + 1)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold shadow-md transition w-full sm:w-auto ${
              (page + 1) * pageSize >= articles.length
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:-translate-y-0.5 hover:shadow-lg'
            }`}
          >
            Next →
          </button>
        </div>
      </div>

      {selected && (
        <ArticleModal
          article={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}