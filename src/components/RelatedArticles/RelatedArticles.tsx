import React from 'react';
import { Link } from 'react-router-dom';
import { User, Calendar, Clock } from 'lucide-react';
import { BlogPost as BlogPostType } from '../../types/blog';
import { blogCategories } from '../../data/blogDataLoader';
import styles from './RelatedArticles.module.scss';

interface RelatedArticlesProps {
  relatedPosts: BlogPostType[];
}

const RelatedArticles: React.FC<RelatedArticlesProps> = ({ relatedPosts }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    const categoryData = blogCategories.find(cat => cat.slug === category);
    return categoryData?.color || '#6B7280';
  };

  if (relatedPosts.length === 0) return null;

  return (
    <section className={styles.relatedArticles}>
      <div className={styles.relatedArticlesContainer}>
        <h3 className={styles.relatedArticlesTitle}>Related Articles</h3>
        <div className={styles.relatedArticlesGrid}>
        {relatedPosts.slice(0, 3).map(relatedPost => (
          <article key={relatedPost.id} className={styles.relatedArticleCard}>
            {relatedPost.featuredImage && (
              <div className={styles.relatedArticleImage}>
                <img
                  src={relatedPost.featuredImage}
                  alt={relatedPost.title}
                  loading="lazy"
                />
                <div className={styles.relatedArticleCategoryBadge}>
                  {blogCategories.find(cat => cat.slug === relatedPost.category)?.name}
                </div>
              </div>
            )}
            
            <div className={styles.relatedArticleContent}>
              <div className={styles.relatedArticleMeta}>
                <div className={styles.relatedArticleMetaItem}>
                  <User className={styles.relatedArticleMetaIcon} />
                  <span>{relatedPost.author.name}</span>
                </div>
                <div className={styles.relatedArticleMetaItem}>
                  <Calendar className={styles.relatedArticleMetaIcon} />
                  <span>{formatDate(relatedPost.publishedAt)}</span>
                </div>
                <div className={styles.relatedArticleMetaItem}>
                  <Clock className={styles.relatedArticleMetaIcon} />
                  <span>{relatedPost.readTime} min read</span>
                </div>
              </div>

              <h4 className={styles.relatedArticleTitle}>
                <Link to={`/blog/${relatedPost.slug}`}>
                  {relatedPost.title}
                </Link>
              </h4>

              <p className={styles.relatedArticleExcerpt}>
                {relatedPost.excerpt}
              </p>

              <div className={styles.relatedArticleTags}>
                {relatedPost.tags.slice(0, 3).map(tag => (
                  <span key={tag} className={styles.relatedArticleTag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedArticles;
