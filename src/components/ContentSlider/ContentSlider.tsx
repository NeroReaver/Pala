import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './ContentSlider.module.scss';

interface SliderItem {
  id: number;
  title: string;
  description: string;
  category: string;
  color: string;
  image: string;
}

const ContentSlider = (): React.ReactElement => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(6);

  const sliderItems: SliderItem[] = [
    {
      id: 1,
      title: "Nakba & Historical Trauma",
      description: "Understanding the 1948 Nakba and its lasting impact on Palestinian identity and collective memory.",
      category: "History",
      color: "#3B82F6",
      image: "/assets/img/blogImage/blogImage1.webp"
    },
    {
      id: 2,
      title: "Palestinian Cuisine & Traditions",
      description: "Explore the rich culinary heritage and traditional practices that define Palestinian culture.",
      category: "Culture",
      color: "#10B981",
      image: "/assets/img/blogImage/blogImage2.webp"
    },
    {
      id: 3,
      title: "Resistance & Resilience",
      description: "Learn about Palestinian resistance movements and the unwavering spirit of the Palestinian people.",
      category: "Resistance",
      color: "#F59E0B",
      image: "/assets/img/blogImage/blogImage3.webp"
    },
    {
      id: 4,
      title: "International Solidarity",
      description: "Discover global movements and organizations standing in solidarity with the Palestinian cause.",
      category: "Solidarity",
      color: "#EF4444",
      image: "/assets/img/blogImage/blogImage4.jpg"
    },
    {
      id: 5,
      title: "Palestinian Education",
      description: "Access educational resources about Palestinian history, culture, and the ongoing struggle for justice.",
      category: "Education",
      color: "#8B5CF6",
      image: "/assets/img/blogImage/blogImage5.webp"
    },
    {
      id: 6,
      title: "Hope for Liberation",
      description: "Explore visions of freedom, justice, and the right of return for Palestinian refugees worldwide.",
      category: "Liberation",
      color: "#06B6D4",
      image: "/assets/img/blogImage/blogImage6.webp"
    },
    {
      id: 7,
      title: "Palestinian Arts & Literature",
      description: "Celebrate Palestinian artists, writers, and cultural expressions that preserve and share Palestinian identity.",
      category: "Arts",
      color: "#EC4899",
      image: "/assets/img/blogImage/blogImage7.webp"
    },
    {
      id: 8,
      title: "Human Rights & Justice",
      description: "Learn about Palestinian human rights advocacy and the fight for justice and equality.",
      category: "Rights",
      color: "#84CC16",
      image: "/assets/img/blogImage/blogImage8.webp"
    },
    {
      id: 9,
      title: "Palestinian Innovation",
      description: "Discover Palestinian entrepreneurs and innovators creating solutions despite ongoing challenges.",
      category: "Innovation",
      color: "#F97316",
      image: "/assets/img/blogImage/blogImage9.webp"
    },
    {
      id: 10,
      title: "Environmental Justice",
      description: "Explore environmental challenges facing Palestine and sustainable solutions for Palestinian communities.",
      category: "Environment",
      color: "#22C55E",
      image: "/assets/img/blogImage/blogImage1.webp"
    },
  ];

  // Calculate responsive items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      const width = window.innerWidth;
      if (width <= 480) {
        setItemsPerView(1);
      } else if (width <= 768) {
        setItemsPerView(2);
      } else if (width <= 1024) {
        setItemsPerView(3);
      } else if (width <= 1200) {
        setItemsPerView(4);
      } else if (width <= 1400) {
        setItemsPerView(5);
      } else {
        setItemsPerView(6);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const maxIndex = Math.max(0, sliderItems.length - itemsPerView);

  // Reset currentIndex if it exceeds maxIndex when screen size changes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  const goToPrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(maxIndex, Math.max(0, index)));
  };

  return (
    <section className={styles['contentSlider']}>
      <div className={styles['container']}>
        <div className={styles['header']}>
          <h2 className={styles['title']}>Explore Palestine</h2>
          <p className={styles['subtitle']}>
            Discover the rich history, culture, and ongoing struggle of the Palestinian people
          </p>
        </div>

        <div className={styles['sliderContainer']}>
          <button 
            className={`${styles['navButton']} ${styles['prevButton']}`}
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            aria-label="Previous Content"
          >
            <ChevronLeft size={24} />
          </button>

          <div className={styles['sliderWrapper']}>
            <div 
              className={styles['sliderTrack']}
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
              }}
            >
              {sliderItems.map((item) => (
                <div key={item.id} className={styles['sliderItem']}>
                  <div className={styles['itemCard']}>
                    <div className={styles['itemImage']}>
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                      />
                      <div
                        className={styles['categoryBadge']}
                        style={{ backgroundColor: item.color }}
                      >
                        {item.category}
                      </div>
                    </div>
                    <div className={styles['itemContent']}>
                      <h3 className={styles['itemTitle']}>{item.title}</h3>
                      <p className={styles['itemDescription']}>{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className={`${styles['navButton']} ${styles['nextButton']}`}
            onClick={goToNext}
            disabled={currentIndex >= maxIndex}
            aria-label="Next Content"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className={styles['indicators']}>
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              className={`${styles['indicator']} ${index === currentIndex ? styles['active'] : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentSlider;
