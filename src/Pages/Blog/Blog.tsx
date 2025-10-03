import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Calendar } from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { blogPosts, blogCategories } from '../../data/blogDataLoader';
import BlogFilter from './Components/BlogFilter';
import Pagination from '../../components/Pagination';
import PopularTags from '../../components/PopularTags';
import { BlogPost } from '../../types/blog';
import styles from './Blog.module.scss';

const Blog = (): React.ReactElement => {
  const { isDarkMode } = useDarkMode();
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>(blogPosts);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [showTags, setShowTags] = useState<boolean>(false);
  const postsPerPage = 12;

  // Get all unique tags from posts
  const allTags = React.useMemo(() => {
    const tagSet = new Set<string>();
    blogPosts.forEach(post => {
      post.tags.forEach(tag => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, []);
  
  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredPosts]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleFirstPage = () => {
    setCurrentPage(1);
  };

  const handleLastPage = () => {
    setCurrentPage(totalPages);
  };

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
      // If clicking the same tag, deselect it
      setSelectedTag('');
      setFilteredPosts(blogPosts);
    } else {
      // Filter posts by selected tag
      setSelectedTag(tag);
      const tagFilteredPosts = blogPosts.filter(post => post.tags.includes(tag));
      setFilteredPosts(tagFilteredPosts);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };


  return (
    <div className={`${styles.blog} ${isDarkMode ? styles.dark : ''}`}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <img 
            src="/public/assets/img/blogImage/blogImage7.webp" 
            alt="Palestinian Stories" 
            className={styles.heroBackground}
          />
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Palestinian Stories
            </h1>
            <p className={styles.heroSubtitle}>
              Discover Palestinian history, culture, and heritage through our curated collection of articles.
            </p>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <BookOpen className={styles.statIcon} />
                <span className={styles.statNumber}>{blogPosts.length}</span>
                <span className={styles.statLabel}>Articles</span>
              </div>
              <div className={styles.stat}>
                <Users className={styles.statIcon} />
                <span className={styles.statNumber}>{new Set(blogPosts.map(p => p.author.name)).size}</span>
                <span className={styles.statLabel}>Authors</span>
              </div>
              <div className={styles.stat}>
                <Calendar className={styles.statIcon} />
                <span className={styles.statNumber}>{blogCategories.length}</span>
                <span className={styles.statLabel}>Categories</span>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Filter */}
        <BlogFilter 
          onFilteredPosts={setFilteredPosts}
          onFilterChange={() => {}}
          filteredCount={filteredPosts.length}
          totalCount={blogPosts.length}
          onShowTags={() => setShowTags(!showTags)}
          showTags={showTags}
        />

        {/* Popular Tags - only show when triggered from filter */}
        {showTags && (
          <PopularTags
            tags={allTags}
            selectedTag={selectedTag}
            onTagClick={handleTagClick}
            title="Popular Tags"
          />
        )}

        {/* Latest Posts */}
        <section className={styles.latestPosts}>
          
          <div className={styles.postsGrid}>
            {paginatedPosts.map(post => (
              <article key={post.id} className={styles.postCard}>
                {post.featuredImage && (
                  <div className={styles.postImage}>
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      loading="lazy"
                    />
                    <div className={styles.categoryBadge}>
                      {blogCategories.find(cat => cat.slug === post.category)?.name}
                    </div>
                  </div>
                )}
                
                <div className={styles.postContent}>
                  <div className={styles.postMeta}>
                    <span className={styles.postDate}>{formatDate(post.publishedAt)}</span>
                    <span>•</span>
                    <span className={styles.postReadTime}>{post.readTime} min</span>
                    <span>•</span>
                    <span className={styles.postAuthor}>{post.author.name}</span>
                  </div>
                  
                  <h3 className={styles.postTitle}>
                    <Link to={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p className={styles.postExcerpt}>
                    {post.excerpt}
                  </p>
                  
                  <div className={styles.postTags}>
                    {post.tags.slice(0, 3).map(tag => (
                      <span key={tag} className={styles.postTag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onFirstPage={handleFirstPage}
          onLastPage={handleLastPage}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
        />
      </div>

    </div>
  );
};

export default Blog;
