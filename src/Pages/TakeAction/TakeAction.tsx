import React, { useState } from 'react';
import { Users, Globe, BookOpen, Target } from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import styles from './TakeAction.module.scss';

interface ActionItem {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  strength: number; // 1-10 scale
  impact: 'Local' | 'National' | 'Global';
  featuredImage: string;
  tags: string[];
}

const TakeAction = (): React.ReactElement => {
  const { isDarkMode } = useDarkMode();
  
  const actionItems: ActionItem[] = [
    {
      id: '1',
      title: 'Share Palestinian Stories on Social Media',
      description: 'Use your social media platforms to amplify Palestinian voices and share authentic stories. Create awareness through posts, stories, and reels.',
      category: 'Awareness',
      difficulty: 'Easy',
      strength: 7,
      impact: 'Global',
      featuredImage: '/assets/img/blogImage/blogImage1.webp',
      tags: ['social media', 'awareness', 'storytelling']
    },
    {
      id: '2',
      title: 'Organize Educational Events',
      description: 'Host workshops, film screenings, or discussion groups about Palestinian history and culture. Education is a powerful tool for change.',
      category: 'Education',
      difficulty: 'Medium',
      strength: 9,
      impact: 'Local',
      featuredImage: '/assets/img/blogImage/blogImage2.webp',
      tags: ['education', 'events', 'community']
    },
    {
      id: '3',
      title: 'Support Palestinian Businesses',
      description: 'Buy from Palestinian-owned businesses and promote them in your networks. Economic support helps build resilience and independence.',
      category: 'Economic',
      difficulty: 'Easy',
      strength: 6,
      impact: 'Global',
      featuredImage: '/assets/img/blogImage/blogImage3.webp',
      tags: ['economic', 'business', 'support']
    },
    {
      id: '4',
      title: 'Write to Your Representatives',
      description: 'Contact your local politicians and demand they take action for Palestinian rights. Political pressure can create real change.',
      category: 'Political',
      difficulty: 'Easy',
      strength: 8,
      impact: 'National',
      featuredImage: '/assets/img/blogImage/blogImage4.jpg',
      tags: ['political', 'advocacy', 'democracy']
    },
    {
      id: '5',
      title: 'Volunteer with Local Organizations',
      description: 'Join local Palestinian solidarity groups and volunteer your time and skills. Collective action creates lasting impact.',
      category: 'Volunteer',
      difficulty: 'Medium',
      strength: 10,
      impact: 'Local',
      featuredImage: '/assets/img/blogImage/blogImage5.webp',
      tags: ['volunteer', 'community', 'solidarity']
    },
    {
      id: '6',
      title: 'Create Educational Content',
      description: 'Write articles, create videos, or design graphics that educate others about Palestinian history and current issues.',
      category: 'Content',
      difficulty: 'Advanced',
      strength: 9,
      impact: 'Global',
      featuredImage: '/assets/img/blogImage/blogImage6.webp',
      tags: ['content creation', 'education', 'media']
    }
  ];

  const categories = [
    { name: 'All', slug: 'all', color: '#6B7280' },
    { name: 'Awareness', slug: 'awareness', color: '#d42f31' },
    { name: 'Education', slug: 'education', color: '#0f0f0f' },
    { name: 'Economic', slug: 'economic', color: '#d42f31' },
    { name: 'Political', slug: 'political', color: '#0f0f0f' },
    { name: 'Volunteer', slug: 'volunteer', color: '#d42f31' },
    { name: 'Content', slug: 'content', color: '#0f0f0f' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredActions = actionItems.filter(action => {
    const matchesCategory = selectedCategory === 'all' || action.category.toLowerCase() === selectedCategory;
    const matchesSearch = action.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         action.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         action.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`${styles.takeAction} ${isDarkMode ? styles.dark : ''}`}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Take Action</h1>
          <p className={styles.heroSubtitle}>
            Ways to help without money. Make a difference through awareness, education, and solidarity.
          </p>
        </div>
      </section>

      {/* Why Take Action Section */}
      <section className={styles.whySection}>
        <div className={styles.whyContainer}>
          <div className={styles.whyBox}>
            <div className={styles.whyIcon}>
              <Users className={styles.icon} />
            </div>
            <h3 className={styles.whyTitle}>Solidarity</h3>
            <p className={styles.whyDescription}>
              Stand with the Palestinian people in their struggle for justice and freedom. Your voice matters.
            </p>
          </div>
          
          <div className={styles.whyBox}>
            <div className={styles.whyIcon}>
              <Globe className={styles.icon} />
            </div>
            <h3 className={styles.whyTitle}>Awareness</h3>
            <p className={styles.whyDescription}>
              Spread accurate information and counter misinformation about Palestine and its people.
            </p>
          </div>
          
          <div className={styles.whyBox}>
            <div className={styles.whyIcon}>
              <BookOpen className={styles.icon} />
            </div>
            <h3 className={styles.whyTitle}>Education</h3>
            <p className={styles.whyDescription}>
              Learn and teach others about Palestinian history, culture, and the ongoing struggle for rights.
            </p>
          </div>
          
          <div className={styles.whyBox}>
            <div className={styles.whyIcon}>
              <Target className={styles.icon} />
            </div>
            <h3 className={styles.whyTitle}>Impact</h3>
            <p className={styles.whyDescription}>
              Every action, no matter how small, contributes to the larger movement for justice and peace.
            </p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className={styles.content}>
        {filteredActions.map((action, index) => (
          <div key={action.id} className={styles.actionSection}>
            <div className={styles.boxNumber}>{index + 1}</div>
            <div className={styles.sectionImage}>
              <img
                src={action.featuredImage}
                alt={action.title}
                loading="lazy"
              />
            </div>
            
            <div className={styles.sectionContent}>
              <div className={styles.strengthScale}>
                <span className={styles.strengthLabel}>Strength</span>
                <div className={styles.strengthBar}>
                  <div 
                    className={styles.strengthFill} 
                    style={{ width: `${(action.strength / 10) * 100}%` }}
                  ></div>
                </div>
                <span className={styles.strengthValue}>{action.strength}/10</span>
              </div>
              
              <h2 className={styles.sectionTitle}>{action.title}</h2>
              
              <div className={styles.descriptionBox}>
                <p className={styles.sectionDescription}>{action.description}</p>
              </div>
              
              <div className={styles.sectionMeta}>
                <div className={styles.metaItem}>
                  <Users className={styles.metaIcon} />
                  <span>{action.impact} Impact</span>
                </div>
              </div>
              
              <div className={styles.sectionTags}>
                {action.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
              
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default TakeAction;
