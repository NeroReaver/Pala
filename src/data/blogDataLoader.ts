import { BlogPost, BlogCategory } from '../types/blog';
// help util to calculate reading time
import { calculateReadingTime } from '../utils/readingTimeCalculator';
import blogData from './BlogPosts/blogData.json';
import blogContent from './BlogPosts/blogContent.json';
import authorsData from './BlogPosts/authors.json';

// Load and combine data
export const loadBlogData = (): BlogPost[] => {
  const authorsMap = new Map(authorsData.map(author => [author.id, author]));
  
  return blogData.map(post => {
    const author = authorsMap.get(post.authorId);
    const content = blogContent.find(c => c.slug === post.slug);
    
    // Calculate reading time from actual content
    const actualContent = content?.content || [];
    const calculatedReadTime = calculateReadingTime(actualContent);
    
    return {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      content: actualContent,
      author: author || { id: 'unknown', name: 'Unknown Author', avatar: '', bio: '' },
      publishedAt: post.date,
      updatedAt: post.date,
      tags: post.tags,
      category: post.category,
      readTime: calculatedReadTime, // Use calculated reading time instead of static
      featuredImage: post.image,
      slug: post.slug,
      status: post.status as 'published' | 'draft' | 'archived'
    };
  });
};

export const blogCategories: BlogCategory[] = [
  {
    id: '1',
    name: 'History',
    slug: 'history',
    description: 'Palestinian historical events and heritage',
    color: '#d42f31'
  },
  {
    id: '2',
    name: 'Culture',
    slug: 'culture',
    description: 'Palestinian traditions, arts, and cultural heritage',
    color: '#0f0f0f'
  },
  {
    id: '3',
    name: 'Politics',
    slug: 'politics',
    description: 'Political developments and analysis',
    color: '#22c55e'
  },
  {
    id: '4',
    name: 'Society',
    slug: 'society',
    description: 'Social issues and community stories',
    color: '#ffffff'
  }
];

// Load blog posts
export const blogPosts: BlogPost[] = loadBlogData();

// Helper functions
export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getBlogPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};

export const getBlogPostsByTag = (tag: string): BlogPost[] => {
  return blogPosts.filter(post => post.tags.includes(tag));
};

export const searchBlogPosts = (query: string): BlogPost[] => {
  const lowercaseQuery = query.toLowerCase();
  return blogPosts.filter(post => 
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.content.some(section => 
      section.content.toLowerCase().includes(lowercaseQuery)
    ) ||
    post.author.name.toLowerCase().includes(lowercaseQuery)
  );
};
