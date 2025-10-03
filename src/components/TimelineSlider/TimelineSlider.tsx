import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './TimelineSlider.module.scss';

interface TimelineSlide {
  year: number;
  title: string;
  description: string;
  type: 'before-after' | 'image' | 'video';
  tag?: string; // Custom tag for the slide (optional, defaults to "Timeline · {year}")
  beforeImage?: string;
  afterImage?: string;
  image?: string;
  video?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

const TimelineSlider = (): React.ReactElement => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Palestinian historical timeline data
  // Default tags for the slides are "Timeline · {Jahr}"
  const slides: TimelineSlide[] = [
    {
      year: 1920,
      title: 'Palestine Under British Mandate',
      description: 'Palestinian society thrives with rich cultural traditions, agriculture, and urban centers before the systematic displacement begins.',
      type: 'before-after',
      beforeImage: '/public/assets/slider/prebritish.webp',
      afterImage: '/public/assets/slider/British-Mandate.jpg',
      beforeLabel: 'Thriving Palestine',
      afterLabel: 'British Mandate',
      tag: 'History, British Mandate, 1920'
    },
    {
      year: 1948,
      title: 'The Nakba - Al-Nakba',
      description: '750,000 Palestinians forcibly displaced from their homes. Over 400 villages destroyed. The beginning of the ongoing refugee crisis.',
      type: 'image',
      tag: 'Nakba, Displacement, Refugees, 1948',
      image: '/public/assets/slider/Pal1.webp'
    },
    {
      year: 1967,
      title: 'Six-Day War & Occupation',
      description: 'Israel occupies remaining Palestinian territories: West Bank, Gaza Strip, and East Jerusalem. Another wave of displacement begins.',
      type: 'before-after',
      tag: 'War, Occupation, Displacement, 1967',
      beforeImage: '/public/assets/slider/Pal3.webp',
      afterImage: '/public/assets/slider/Pal2.webp',
      beforeLabel: 'First they came',
      afterLabel: 'Then they took'
    },
    {
      year: 1987,
      title: 'First Intifada - الانتفاضة',
      description: 'Palestinian popular uprising against Israeli occupation. Mass civil disobedience, strikes, and resistance across occupied territories.',
      type: 'video',
      tag: 'Intifada, Uprising, Resistance, 1987',
      video: '/public/assets/slider/intifada.mp4'
    },
    {
      year: 2000,
      title: 'Second Intifada',
      description: 'The Al-Aqsa Intifada erupts after provocative visit to Al-Aqsa Mosque. Five years of Palestinian resistance and struggle.',
      type: 'image',
      tag: 'Intifada, Resistance, Al-Aqsa, 2000',
      image: 'public/assets/slider/secondIntifada.webp'
    },
    {
      year: 2023,
      title: 'Ongoing Resistance & Hope',
      description: 'Despite decades of occupation, displacement, and oppression, Palestinian resilience endures. The struggle for freedom, justice, and return continues.',
      type: 'before-after',
      tag: 'Resistance, Occupation, Gaza, 2023',
      beforeImage: 'public/assets/slider/gazabefore2025.jpg',
      afterImage: 'public/assets/slider/gaza2025.webp',
      beforeLabel: 'Before',
      afterLabel: 'After'
    }
  ];
  
  const currentSlide = slides[currentIndex];

  // Safety check
  if (!currentSlide) {
    return <div>Loading...</div>;
  }

  // Handle mouse/touch drag for before-after slider
  const handleMouseDown = (e: React.MouseEvent) => {
    if (currentSlide.type === 'before-after') {
      setIsDragging(true);
      updateSliderPosition(e.clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && sliderRef.current) {
      updateSliderPosition(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const updateSliderPosition = (clientX: number) => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
    return undefined;
  }, [isDragging]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
    setSliderPosition(50); // Reset slider position
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    setSliderPosition(50);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setSliderPosition(50);
  };

  return (
    <div className={styles['timelineContainer']} ref={containerRef}>
      <div className={styles['slideWrapper']}>
        
        {/* Navigation Arrows - Hidden */}

        {/* Main Content Area */}
        <div className={styles['contentWrapper']}>
          
          {/* Visual Content */}
          <div 
            className={styles['visualContent']}
            ref={sliderRef}
            onMouseDown={handleMouseDown}
          >
            {currentSlide.type === 'before-after' && (
              <div className={styles['beforeAfter']}>
                <div className={styles['imageWrapper']}>
                  <img 
                    src={currentSlide.afterImage} 
                    alt={currentSlide.afterLabel || 'After'}
                    className={styles['afterImage']}
                  />
                  <div 
                    className={styles['beforeImageWrapper']}
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <img 
                      src={currentSlide.beforeImage} 
                      alt={currentSlide.beforeLabel || 'Before'}
                      className={styles['beforeImage']}
                    />
                  </div>
                  <div 
                    className={styles['slider']}
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className={styles['sliderButton']}>
                      <ChevronLeft size={16} />
                      <ChevronRight size={16} />
                    </div>
                    <div className={styles['sliderLine']} />
                  </div>
                </div>
                <div className={styles['labels']}>
                  <span className={styles['labelBefore']}>{currentSlide.beforeLabel}</span>
                  <span className={styles['labelAfter']}>{currentSlide.afterLabel}</span>
                </div>
              </div>
            )}

            {currentSlide.type === 'image' && (
              <div className={styles['singleImage']}>
                <img 
                  src={currentSlide.image} 
                  alt={currentSlide.title}
                  className={styles['image']}
                />
              </div>
            )}

            {currentSlide.type === 'video' && (
              <div className={styles['videoWrapper']}>
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  disablePictureInPicture
                  disableRemotePlayback
                  className={styles['video']}
                  key={currentIndex}
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                  data-plyr="false"
                >
                  <source src={currentSlide.video} type="video/mp4" />
                </video>
              </div>
            )}

            {/* Overlay gradient */}
            <div className={styles['overlay']} />
          </div>

          {/* Text Content */}
          <div 
            className={styles['textContent']}
          >
            <div className={styles['yearBadgeContainer']}>
              {(currentSlide.tag || `Timeline · ${currentSlide.year}`)
                .split(',')
                .map((tag, index) => (
                  <span key={index} className={styles['yearBadge']}>
                    {tag.trim()}
                  </span>
                ))}
            </div>
            <h2 className={styles['title']}>
              {currentSlide.title}
            </h2>
            <p className={styles['description']}>
              {currentSlide.description}
            </p>
          </div>
        </div>

        {/* Timeline Navigation - Bottom */}
        <div className={styles['timelineNav']}>
          <div className={styles['timelineLine']} />
          <div className={styles['timelineDots']}>
            {slides.map((slide, index) => (
              <button
                key={slide.year}
                className={`${styles['timelineDot']} ${index === currentIndex ? styles['active'] : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to ${slide.year}`}
              >
                <span className={styles['dotYear']}>{slide.year}</span>
                <span className={styles['dotCircle']} />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default TimelineSlider;
