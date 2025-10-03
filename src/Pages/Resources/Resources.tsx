import React, { useState } from 'react';
import { Download, Share2, Play, Maximize2, X } from 'lucide-react';
import { resourcesData, Resource } from '../../data/resourcesData';
import styles from './Resources.module.scss';


const Resources = (): React.ReactElement => {
  const [resources] = useState<Resource[]>(resourcesData);
  const [lightboxResource, setLightboxResource] = useState<Resource | null>(null);

  const handleDownload = (resource: Resource) => {
    // Simulate download
    const link = document.createElement('a');
    link.href = resource.url;
    link.download = resource.title;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async (resource: Resource) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: resource.title,
          text: `Check out this ${resource.type}: ${resource.title}`,
          url: resource.url,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(resource.url);
      alert('Link copied to clipboard!');
    }
  };

  const handleFullscreen = (resource: Resource) => {
    setLightboxResource(resource);
  };

  const closeLightbox = () => {
    setLightboxResource(null);
  };

  return (
    <div className={styles.resources}>
      <div className={styles.container}>

        {/* Masonry Grid */}
        <div className={styles.masonryGrid}>
          {resources.map((resource) => (
            <div key={resource.id} className={styles.resourceCard}>
              <div className={styles.resourceImage}>
                <img src={resource.thumbnail} alt={resource.title} />
                <div className={styles.resourceOverlay}>
                  <div className={styles.resourceActions}>
                    <button 
                      className={styles.actionButton} 
                      title="Download"
                      onClick={() => handleDownload(resource)}
                    >
                      <Download size={20} />
                    </button>
                    <button 
                      className={styles.actionButton} 
                      title="Share"
                      onClick={() => handleShare(resource)}
                    >
                      <Share2 size={20} />
                    </button>
                    {resource.type === 'video' ? (
                      <button 
                        className={styles.actionButton} 
                        title="Play Video"
                        onClick={() => handleFullscreen(resource)}
                      >
                        <Play size={20} />
                      </button>
                    ) : (
                      <button 
                        className={styles.actionButton} 
                        title="View Fullscreen"
                        onClick={() => handleFullscreen(resource)}
                      >
                        <Maximize2 size={20} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              
              <div className={styles.resourceContent}>
                <h3 className={styles.resourceTitle}>{resource.title}</h3>
                <div className={styles.resourceMeta}>
                  {resource.size && (
                    <span className={styles.metaItem}>
                      {resource.size}
                    </span>
                  )}
                  <span className={styles.metaItem}>
                    {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                  </span>
                  <span className={styles.metaItem}>
                    {resource.category.charAt(0).toUpperCase() + resource.category.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxResource && (
          <div className={styles.lightbox} onClick={closeLightbox}>
            <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
              <button className={styles.lightboxClose} onClick={closeLightbox}>
                <X size={24} />
              </button>
              
              <div className={styles.lightboxMedia}>
                {lightboxResource.type === 'video' ? (
                  <video 
                    controls 
                    autoPlay 
                    className={styles.lightboxVideo}
                    src={lightboxResource.thumbnail}
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img 
                    src={lightboxResource.thumbnail} 
                    alt={lightboxResource.title}
                    className={styles.lightboxImage}
                  />
                )}
              </div>
              
              <div className={styles.lightboxInfo}>
                <h3 className={styles.lightboxTitle}>{lightboxResource.title}</h3>
                <div className={styles.lightboxActions}>
                  <button 
                    className={styles.lightboxButton}
                    onClick={() => handleDownload(lightboxResource)}
                  >
                    <Download size={16} />
                    Download
                  </button>
                  <button 
                    className={styles.lightboxButton}
                    onClick={() => handleShare(lightboxResource)}
                  >
                    <Share2 size={16} />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;
