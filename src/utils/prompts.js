export function summarizePrompt(article) {
  return `Summarize the following news article into a very short format:
1) Two-line TL;DR (each line short).
2) Three bullet 'Key takeaways' (explicit bullets).
Do not add any extra commentary.

Article metadata:
Title: ${article.title}
Source: ${article.source}
Date: ${article.publishedAt}

Article content:
${article.content}`;
}

export function rewritePrompt(article) {
  return `Rewrite the article below in a friendly, simple tone for a general audience (high school reading level).
- Keep it short: about 4-5 short paragraphs.
- Use plain language, explain medical terms in parentheses.
- Keep the facts intact.

Article:
Title: ${article.title}
Content: ${article.content}`;
}