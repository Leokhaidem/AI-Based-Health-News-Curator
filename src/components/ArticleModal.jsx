import React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRewrite, useSummaries } from '../hooks/userArticles';

export default function ArticleModal({ article, onClose }) {
  const queryClient = useQueryClient();
  const { getSummaryFromCache, generate } = useSummaries();
  const rewrite = useRewrite();
  const summary = getSummaryFromCache(article.id);
  const rewritten = queryClient.getQueryData(['rewrite', article.id]) || null;

  // Use the mutation's isPending state instead of local state
  const isGenerating = generate.isPending;
  const isRewriting = rewrite.isPending;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-5 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-red-500 text-white flex items-center justify-center text-base sm:text-lg font-bold shadow-md hover:bg-red-600 hover:scale-105 transition"
        >
          ✕
        </button>

        <div className="mb-6 sm:mb-8 pr-6 sm:pr-10">
          <h2 className="text-xl sm:text-3xl font-bold text-gray-900 mb-2 leading-snug">
            {article.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            {article.source} • {article.publishedAt}
          </p>
        </div>

        <div className="border-b border-gray-200 pb-6 sm:pb-7 mb-6 sm:mb-7">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2.5 sm:mb-3 flex items-center gap-2">
            📋 Summary &amp; Takeaways
          </h3>
          {isGenerating ? (
            <div className="flex items-center gap-2 px-3 sm:px-4 py-3 rounded-lg bg-indigo-50 text-indigo-700 text-xs sm:text-sm mb-3 sm:mb-4">
              <div className="w-4 h-4 border-2 border-indigo-100 border-t-indigo-500 rounded-full animate-spin" />
              <span>Generating summary...</span>
            </div>
          ) : summary ? (
            <div className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-gray-700 bg-gray-100 px-3 sm:px-4 py-3 rounded-lg border-l-4 border-indigo-500 mb-3 sm:mb-4">
              {summary}
            </div>
          ) : (
            <p className="text-xs sm:text-sm italic text-gray-400 mb-3 sm:mb-4">
              No summary yet.
            </p>
          )}
          <button
            onClick={() => generate.mutate(article)}
            disabled={isGenerating}
            className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold shadow-md transition ${
              isGenerating
                ? 'bg-indigo-300 text-white cursor-not-allowed opacity-70'
                : 'bg-linear-to-r from-indigo-500 to-violet-500 text-white hover:-translate-y-0.5 hover:shadow-lg'
            }`}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              '🔄 Regenerate Summary'
            )}
          </button>
        </div>

        <div className="border-b border-gray-200 pb-7 mb-7">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2.5 sm:mb-3">
            📄 Original Content
          </h3>
          <div className="max-h-52 overflow-y-auto bg-gray-50 px-3 sm:px-4 py-3 rounded-lg text-[11px] sm:text-xs md:text-sm leading-relaxed text-gray-700 border border-gray-200">
            {article.content}
          </div>
        </div>

        <div className="pb-1 sm:pb-2">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2.5 sm:mb-3 flex items-center gap-2">
            ✍️ Simplified Rewrite{' '}
            {isRewriting && (
              <span className="text-xs font-normal text-gray-500">
                (Writing...)
              </span>
            )}
          </h3>

          {isRewriting ? (
            <div className="flex items-center gap-2 px-3 sm:px-4 py-3 rounded-lg bg-emerald-50 text-emerald-700 text-xs sm:text-sm mb-3 sm:mb-4">
              <div className="w-4 h-4 border-2 border-emerald-100 border-t-emerald-500 rounded-full animate-spin" />
              <span>Rewriting in simpler language...</span>
            </div>
          ) : rewritten ? (
            <div className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-emerald-900 bg-emerald-50 px-3 sm:px-4 py-3 rounded-lg border-l-4 border-emerald-500 mb-3 sm:mb-4">
              {rewritten}
            </div>
          ) : (
            <p className="text-xs sm:text-sm italic text-gray-400 mb-3 sm:mb-4">
              No rewrite yet. Click the button below to generate a simplified
              version.
            </p>
          )}

          <button
            onClick={() => rewrite.mutate(article)}
            disabled={isRewriting}
            className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold shadow-md transition ${
              isRewriting
                ? 'bg-emerald-300 text-white cursor-not-allowed opacity-70'
                : 'bg-linear-to-r from-emerald-500 to-emerald-600 text-white hover:-translate-y-0.5 hover:shadow-lg'
            }`}
          >
            {isRewriting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Rewriting...
              </>
            ) : (
              '✨ Rewrite in Simple Language'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}