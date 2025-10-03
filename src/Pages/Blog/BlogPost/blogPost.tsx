import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Tag, Folder } from 'lucide-react';
import { useDarkMode } from '../../../contexts/DarkModeContext';
import { BlogPost as BlogPostType } from '../../../types/blog';
import { getBlogPostBySlug, blogPosts, blogCategories } from '../../../data/blogDataLoader';
import RelatedArticles from '../../../components/RelatedArticles';
import styles from './blogPost.module.scss';

const BlogPost = (): React.ReactElement => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isDarkMode } = useDarkMode();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostType[]>([]);

  useEffect(() => {
    if (slug) {
      const foundPost = getBlogPostBySlug(slug);
      if (foundPost) {
        setPost(foundPost);
        
        // Find related posts based on tags (intelligent matching)
        const currentPostTags = foundPost.tags;
        const related = blogPosts
          .filter(p => p.id !== foundPost.id)
          .map(post => {
            // Calculate tag similarity score
            const commonTags = post.tags.filter(tag => 
              currentPostTags.some(currentTag => 
                currentTag.toLowerCase() === tag.toLowerCase()
              )
            );
            return {
              post,
              score: commonTags.length + (post.category === foundPost.category ? 1 : 0)
            };
          })
          .sort((a, b) => b.score - a.score)
          .slice(0, 3)
          .map(item => item.post);
        setRelatedPosts(related);
      } else {
        // Post not found, redirect to blog grid
        navigate('/blog');
      }
    }
  }, [slug, navigate]);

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


  const renderContentSections = (sections: any[]) => {
    return sections.map((section, index) => (
      <div key={index} className={styles.contentSection}>
        <div 
          dangerouslySetInnerHTML={{ __html: section.content }}
          className={styles.contentHtml}
        />
      </div>
    ));
  };

  if (!post) {
    return (
      <div className={`${styles.blogPost} ${isDarkMode ? styles.dark : ''}`}>
        <div className={styles.container}>
          <div className={styles.loading}>
            <h2>Loading...</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.blogPost} ${isDarkMode ? styles.dark : ''}`}>
      <div className={styles.container}>
        {/* Back Button */}
        <div className={styles.backButton}>
          <Link to="/blog" className={styles.backLink}>
            <ArrowLeft className={styles.backIcon} />
            Back to Blog
          </Link>
        </div>

        {/* Article Header */}
        <header className={styles.articleHeader}>
          <div className={styles.articleMetaHeader}>
            <div className={styles.categoryBadge}>
              <Folder className={styles.categoryIcon} />
              {blogCategories.find(cat => cat.slug === post.category)?.name}
            </div>
            <div className={styles.metaInfo}>
              <div className={styles.metaItem}>
                <Calendar className={styles.metaIcon} />
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              <div className={styles.metaItem}>
                <Clock className={styles.metaIcon} />
                <span>{post.readTime} min read</span>
              </div>
            </div>
          </div>
          
          <h1 className={styles.articleTitle}>{post.title}</h1>
          

        </header>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className={styles.featuredImage}>
            <img
              src={post.featuredImage}
              alt={post.title}
              className={styles.featuredImageImg}
            />
          </div>
        )}

        {/* Article Content */}
        <article className={styles.articleContent}>
          <div className={styles.content}>
            {renderContentSections(post.content)}
          </div>
        </article>

        {/* Tags */}
        <div className={styles.tagsSection}>
          <h3 className={styles.tagsTitle}>Tags</h3>
          <div className={styles.tags}>
            {post.tags.map(tag => (
              <span key={tag} className={styles.tag}>
                <Tag className={styles.tagIcon} />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Author Bio */}
        {post.author.bio && (
          <div className={styles.authorBioSection}>
            <h3 className={styles.authorBioTitle}>About the Author</h3>
            <div className={styles.authorBioContent}>
              {post.author.avatar && (
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className={styles.authorBioAvatar}
                />
              )}
              <div className={styles.authorBioText}>
                <h4 className={styles.authorBioName}>{post.author.name}</h4>
                <p className={styles.authorBioDescription}>{post.author.bio}</p>
              </div>
            </div>
          </div>
        )}

      </div>
      
      {/* Related Articles - Outside container for full width */}
      <RelatedArticles relatedPosts={relatedPosts} />
    </div>
  );
};

export default BlogPost;