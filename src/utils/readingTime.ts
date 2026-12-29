/**
 * Estimates reading time in whole minutes for article body content.
 * @param content - Plain text or markdown content
 * @param wordsPerMinute - Average reading speed (default 200 wpm)
 * @returns Reading time in minutes (minimum 1)
 */
export function readingMinutes(content: string, wordsPerMinute = 200): number {
  if (!content) return 1;
  // Strip code blocks and markdown symbols for closer word count approximation
  const cleanText = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#*`_~>[\]()]/g, ' ')
    .trim();

  const words = cleanText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
