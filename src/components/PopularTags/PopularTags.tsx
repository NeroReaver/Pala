import React from 'react';
import { Tag } from 'lucide-react';
import styles from './PopularTags.module.scss';

interface PopularTagsProps {
  tags: string[];
  selectedTag: string;
  onTagClick: (tag: string) => void;
  title?: string;
}

const PopularTags: React.FC<PopularTagsProps> = ({
  tags,
  selectedTag,
  onTagClick,
  title = "Popular Tags"
}) => {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className={styles.tagsContainer}>
      <h3 className={styles.tagsTitle}>{title}</h3>
      <div className={styles.tags}>
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => onTagClick(tag)}
            className={`${styles.tag} ${selectedTag === tag ? styles.tagActive : ''}`}
          >
            <Tag className={styles.tagIcon} />
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PopularTags;
