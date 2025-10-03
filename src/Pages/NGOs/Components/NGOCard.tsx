import React from 'react';
import { ExternalLink, MapPin, Calendar, Users } from 'lucide-react';
import { NGO } from '../../../data/ngoData';
import styles from './NGOCard.module.scss';

interface NGOCardProps {
  ngo: NGO;
}

const NGOCard: React.FC<NGOCardProps> = ({ ngo }) => {
  const handleVisitWebsite = () => {
    window.open(ngo.website, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={styles.ngoCard}>
      <div className={styles.imageContainer}>
        <img src={ngo.image} alt={ngo.name} />
        <div className={styles.category}>
          {ngo.category}
        </div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{ngo.name}</h3>
        <p className={styles.description}>{ngo.description}</p>
        
        <div className={styles.focusAreas}>
          <h4>Focus Areas:</h4>
          <div className={styles.tags}>
            {ngo.focus.map((area, index) => (
              <span key={index} className={styles.tag}>
                {area}
              </span>
            ))}
          </div>
        </div>
        
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <MapPin size={16} />
            <span>{ngo.location}</span>
          </div>
          <div className={styles.metaItem}>
            <Calendar size={16} />
            <span>Founded {ngo.founded}</span>
          </div>
          <div className={styles.metaItem}>
            <Users size={16} />
            <span>{ngo.impact}</span>
          </div>
        </div>
        
        <div className={styles.actions}>
          <button 
            className={styles.websiteButton}
            onClick={handleVisitWebsite}
          >
            <ExternalLink size={16} />
            Visit Website
          </button>
        </div>
      </div>
    </div>
  );
};

export default NGOCard;
