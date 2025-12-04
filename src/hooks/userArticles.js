import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import ARTICLES from '../mock/articles';
import { summarizeArticle, rewriteArticleSimpler } from '../lib/ai';

// Fetch mock articles
function fetchMockArticles() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(ARTICLES), 400);
  });
}

export function useFetchArticles() {
  return useQuery({
    queryKey: ['articles'],
    queryFn: fetchMockArticles,
    staleTime: 1000 * 60 * 5
  });
}

export function useSummaries() {
  const qc = useQueryClient();

  const generate = useMutation({
    mutationFn: async (article) => {
      const summaryText = await summarizeArticle(article);
      return { id: article.id, summaryText };
    },
    onSuccess: (data) => {
      qc.setQueryData(['summary', data.id], data.summaryText);
    }
  });

  const getSummaryFromCache = (id) => {
    return qc.getQueryData(['summary', id]) || null;
  };

  return { generate, getSummaryFromCache };
}

export function useRewrite() {
  const qc = useQueryClient();
  
  return useMutation({
    mutationFn: async (article) => {
      const rewritten = await rewriteArticleSimpler(article);
      return { id: article.id, rewritten };
    },
    onSuccess: (data) => {
      qc.setQueryData(['rewrite', data.id], data.rewritten);
    }
  });
}