import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import styles from './PalestinianVoices.module.scss';

interface VoiceItem {
  id: number;
  quote: string;
  author: string;
  role: string;
  location: string;
}

const PalestinianVoices = (): React.ReactElement => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const voiceItems: VoiceItem[] = [
    {
      id: 1,
      quote: "We are not numbers. We are human beings with dreams, aspirations, and the right to live in dignity on our own land.",
      author: "Dr. Refaat Alareer",
      role: "Writer & Professor",
      location: "Gaza"
    },
    {
      id: 2,
      quote: "Our resistance is not just about stones and bullets. It's about preserving our culture, our stories, and our identity.",
      author: "Mahmoud Darwish",
      role: "Poet",
      location: "Palestine"
    },
    {
      id: 3,
      quote: "Every olive tree we plant is an act of resistance. Every story we tell is a victory against erasure.",
      author: "Fatima Al-Zahra",
      role: "Environmental Activist",
      location: "West Bank"
    },
    {
      id: 4,
      quote: "We don't need permission to exist. We don't need permission to dream of freedom. Palestine will be free.",
      author: "Ahed Tamimi",
      role: "Youth Activist",
      location: "Nabi Saleh"
    },
    {
      id: 5,
      quote: "Our children deserve to grow up knowing their history, their culture, and their right to return to their homeland.",
      author: "Dr. Hanan Ashrawi",
      role: "Politician & Scholar",
      location: "Ramallah"
    },
    {
      id: 6,
      quote: "The Nakba is not just a historical event. It's an ongoing reality that we live with every single day.",
      author: "Elias Khoury",
      role: "Novelist",
      location: "Beirut"
    },
    {
      id: 7,
      quote: "Our art is our weapon. Through music, poetry, and visual arts, we keep our culture alive and share our truth with the world.",
      author: "Mohammed Assaf",
      role: "Singer",
      location: "Gaza"
    },
    {
      id: 8,
      quote: "Justice is not a privilege—it's a right. And we will continue to fight for it until Palestine is free.",
      author: "Raja Shehadeh",
      role: "Lawyer & Writer",
      location: "Ramallah"
    },
    {
      id: 9,
      quote: "Our land is not just soil and stones. It's our memory, our identity, and our future. We will never abandon it.",
      author: "Ghassan Kanafani",
      role: "Writer & Revolutionary",
      location: "Palestine"
    }
  ];

  // Auto-rotate quotes every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % voiceItems.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [voiceItems.length]);

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + voiceItems.length) % voiceItems.length);
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % voiceItems.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className={styles['palestinianVoices']}>
      <div className={styles['container']}>
        <div className={styles['header']}>
          <h2 className={styles['title']}>Voices from Palestine</h2>
          <p className={styles['subtitle']}>
            Authentic voices sharing their stories, dreams, and unwavering hope for justice
          </p>
        </div>

        <div className={styles['quoteContainer']}>
          <button 
            className={`${styles['navButton']} ${styles['prevButton']}`}
            onClick={goToPrevious}
            aria-label="Previous Quote"
          >
            <ChevronLeft size={24} />
          </button>

          <div className={styles['quoteWrapper']}>
            <div className={styles['quoteCard']}>
              <div className={styles['quoteIcon']}>
                <Quote size={32} />
              </div>
              <blockquote className={styles['quoteText']}>
                "{voiceItems[currentIndex]?.quote || ''}"
              </blockquote>
              <div className={styles['quoteAuthor']}>
                <div className={styles['authorInfo']}>
                  <h4 className={styles['authorName']}>{voiceItems[currentIndex]?.author || ''}</h4>
                  <p className={styles['authorRole']}>{voiceItems[currentIndex]?.role || ''}</p>
                  <p className={styles['authorLocation']}>{voiceItems[currentIndex]?.location || ''}</p>
                </div>
              </div>
            </div>
          </div>

          <button 
            className={`${styles['navButton']} ${styles['nextButton']}`}
            onClick={goToNext}
            aria-label="Next Quote"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className={styles['indicators']}>
          {voiceItems.map((_, index) => (
            <button
              key={index}
              className={`${styles['indicator']} ${index === currentIndex ? styles['active'] : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to Quote ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PalestinianVoices;
