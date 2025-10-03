/**
 * Utility to calculate reading time based on content
 */

interface ContentSection {
  sectionId: string;
  content: string;
}

/**
 * Calculate reading time in minutes based on content
 * @param content - Array of content sections
 * @param wordsPerMinute - Average reading speed (default: 200 WPM)
 * @returns Reading time in minutes
 */
export const calculateReadingTime = (
  content: ContentSection[], 
  wordsPerMinute: number = 200
): number => {
  if (!content || content.length === 0) {
    return 1; // Minimum 1 minute
  }

  // Extract text from HTML content
  const extractTextFromHtml = (html: string): string => {
    // Remove HTML tags and decode entities
    const text = html
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/&nbsp;/g, ' ') // Replace &nbsp; with space
      .replace(/&amp;/g, '&') // Replace &amp; with &
      .replace(/&lt;/g, '<') // Replace &lt; with <
      .replace(/&gt;/g, '>') // Replace &gt; with >
      .replace(/&quot;/g, '"') // Replace &quot; with "
      .replace(/&#39;/g, "'") // Replace &#39; with '
      .trim();
    
    return text;
  };

  // Count words in all content sections
  let totalWords = 0;
  
  content.forEach(section => {
    const text = extractTextFromHtml(section.content);
    const words = text.split(/\s+/).filter(word => word.length > 0);
    totalWords += words.length;
  });

  // Calculate reading time
  const readingTime = Math.ceil(totalWords / wordsPerMinute);
  
  // Return minimum 1 minute, maximum 60 minutes
  return Math.max(1, Math.min(60, readingTime));
};

/**
 * Get reading time with formatted display text
 * @param content - Array of content sections
 * @param wordsPerMinute - Average reading speed
 * @returns Object with minutes and display text
 */
export const getReadingTimeDisplay = (
  content: ContentSection[], 
  wordsPerMinute: number = 200
): { minutes: number; display: string } => {
  const minutes = calculateReadingTime(content, wordsPerMinute);
  
  return {
    minutes,
    display: `${minutes} min read`
  };
};

/**
 * Calculate word count for content
 * @param content - Array of content sections
 * @returns Total word count
 */
export const getWordCount = (content: ContentSection[]): number => {
  if (!content || content.length === 0) {
    return 0;
  }

  const extractTextFromHtml = (html: string): string => {
    return html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();
  };

  let totalWords = 0;
  
  content.forEach(section => {
    const text = extractTextFromHtml(section.content);
    const words = text.split(/\s+/).filter(word => word.length > 0);
    totalWords += words.length;
  });

  return totalWords;
};

/**
 * Get content statistics
 * @param content - Array of content sections
 * @returns Object with various content statistics
 */
export const getContentStats = (content: ContentSection[]) => {
  const wordCount = getWordCount(content);
  const readingTime = calculateReadingTime(content);
  const sectionCount = content.length;
  
  return {
    wordCount,
    readingTime,
    sectionCount,
    averageWordsPerSection: sectionCount > 0 ? Math.round(wordCount / sectionCount) : 0
  };
};
