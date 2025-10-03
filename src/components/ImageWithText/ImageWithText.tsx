import React from 'react';
import styles from './ImageWithText.module.scss';

interface ImageWithTextProps {
  imageSrc: string;
  text: string;
  alt?: string;
}

const ImageWithText: React.FC<ImageWithTextProps> = ({ 
  imageSrc, 
  text, 
  alt = "Image with text overlay" 
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.imageContainer}>
        <img 
          src={imageSrc} 
          alt={alt} 
          className={styles.image}
        />
        <div className={styles.textOverlay}>
          <p className={styles.text}>{text}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageWithText;
