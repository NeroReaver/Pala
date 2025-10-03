import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, Users } from 'lucide-react';
import { useDarkMode } from '../../../contexts/DarkModeContext';
import { ngoData } from '../../../data/ngoData';
import styles from './NGOSlider.module.scss';

const NGOSlider = (): React.ReactElement => {
  const { isDarkMode } = useDarkMode();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Get featured NGOs (mix from different regions)
  const featuredNGOs = ngoData.flatMap(region => region.ngos).slice(0, 6);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === featuredNGOs.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [featuredNGOs.length]);

  const handlePrevious = () => {
    setCurrentIndex(currentIndex === 0 ? featuredNGOs.length - 1 : currentIndex - 1);
  };

  const handleNext = () => {
    setCurrentIndex(currentIndex === featuredNGOs.length - 1 ? 0 : currentIndex + 1);
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handleVisitWebsite = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const currentNGO = featuredNGOs[currentIndex];

  return (
    <div className={`${styles.slider} ${isDarkMode ? styles.darkMode : styles.lightMode}`}>
      <div className={styles.sliderContainer}>
        {/* Main Content */}
        <div className={styles.slideContent}>
          <div className={styles.slideImage}>
            <img src={currentNGO.image} alt={currentNGO.name} />
            <div className={styles.imageOverlay}>
              <div className={styles.categoryBadge}>
                {currentNGO.category}
              </div>
            </div>
          </div>
          
          <div className={styles.slideInfo}>
            <div className={styles.slideHeader}>
              <h2 className={styles.slideTitle}>{currentNGO.name}</h2>
              <p className={styles.slideDescription}>{currentNGO.description}</p>
            </div>
            
            <div className={styles.slideMeta}>
              <div className={styles.metaItem}>
                <MapPin size={16} />
                <span>{currentNGO.location}</span>
              </div>
              <div className={styles.metaItem}>
                <Users size={16} />
                <span>{currentNGO.impact}</span>
              </div>
            </div>
            
            <div className={styles.slideTags}>
              {currentNGO.focus.slice(0, 3).map((focus, index) => (
                <span key={index} className={styles.tag}>
                  {focus}
                </span>
              ))}
            </div>
            
            <div className={styles.slideActions}>
              <button 
                className={styles.visitButton}
                onClick={() => handleVisitWebsite(currentNGO.website)}
              >
                <ExternalLink size={16} />
                Visit Website
              </button>
              <button className={styles.learnMoreButton}>
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.sliderNavigation}>
          <button 
            className={styles.navButton}
            onClick={handlePrevious}
            aria-label="Previous NGO"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className={styles.dotsContainer}>
            {featuredNGOs.map((_, index) => (
              <button
                key={index}
                className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          
          <button 
            className={styles.navButton}
            onClick={handleNext}
            aria-label="Next NGO"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default NGOSlider;
