import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetchArticles } from '../hooks/userArticles';

export default function Screen1Load() {
  const navigate = useNavigate();
  const { data, isLoading, error } = useFetchArticles();

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-500 to-purple-600 px-4 py-6">
      <div className="bg-white rounded-2xl px-5 py-7 sm:px-8 sm:py-9 max-w-xl w-full shadow-2xl">
        <div className="text-center mb-7 sm:mb-9">
          <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 mb-1.5 sm:mb-2">
            📰 Health News Curator
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            AI-Powered Health News Summarization
          </p>
        </div>

        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-block bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold mb-2.5 sm:mb-3">
            Step 1 of 3
          </div>
          <h2 className="text-lg sm:text-2xl font-semibold text-gray-800 mb-1">
            Load Articles
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Loading health news articles from our database...
          </p>
        </div>

        <div className="min-h-[120px] sm:min-h-[150px] flex items-center justify-center">
          {isLoading && (
            <div className="text-center">
              <div className="w-8 h-8 sm:w-10 sm:h-10 border-4 border-gray-200 border-t-indigo-500 rounded-full animate-spin mx-auto mb-3 sm:mb-4" />
              <p className="text-gray-500 text-xs sm:text-sm">Loading mock articles...</p>
            </div>
          )}

          {error && (
            <div className="text-center text-sm text-red-500">
              <p>❌ Error loading articles: {error.message}</p>
            </div>
          )}

          {data && (
            <div className="text-center w-full">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold mx-auto mb-4 sm:mb-5">
                ✓
              </div>
              <p className="text-sm sm:text-base text-gray-700 mb-5 sm:mb-6">
                Successfully loaded{' '}
                <strong className="text-emerald-500 font-semibold">
                  {data.length}
                </strong>{' '}
                health news articles
              </p>
              <button
                onClick={() => navigate('/summaries')}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl text-sm font-semibold text-white shadow-lg bg-linear-to-r from-indigo-500 to-purple-600 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition"
              >
                Continue to Summaries →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}