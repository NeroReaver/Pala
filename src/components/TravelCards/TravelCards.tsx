import React from 'react';
import { Check } from 'lucide-react';
import styles from './TravelCards.module.scss';

interface TravelCard {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  buttonText: string;
  reverse?: boolean;
}

const TravelCards = (): React.ReactElement => {
  const cards: TravelCard[] = [
    {
      id: 1,
      title: "Discover Palestine",
      subtitle: "Historical Cities: Jerusalem & Bethlehem",
      description: "Journey through the heart of Palestinian heritage",
      image: "/assets/img/blogImage/blogImage1.webp",
      features: [
        "Private tours of the Old City of Jerusalem and holy sites",
        "Traditional Palestinian cuisine and cultural experiences",
        "Opportunity to witness the resilience and beauty of Palestinian life"
      ],
      buttonText: "Learn More",
      reverse: false
    },
    {
      id: 2,
      title: "Cultural Heritage",
      subtitle: "Stories of resilience and hope",
      description: "A land where history comes alive through its people",
      image: "/assets/img/blogImage/blogImage2.webp",
      features: [
        "Explore ancient olive groves and traditional villages",
        "Meet local artisans preserving centuries-old crafts",
        "Visit UNESCO World Heritage Sites and cultural landmarks"
      ],
      buttonText: "Explore",
      reverse: true
    },
    {
      id: 3,
      title: "Support Local Communities",
      subtitle: "Empowering Palestinian families",
      description: "Your visit makes a direct impact on Palestinian livelihoods",
      image: "/assets/img/blogImage/blogImage3.webp",
      features: [
        "Stay in family-run guesthouses and support local businesses",
        "Purchase authentic Palestinian handicrafts and products",
        "Connect with community projects and social enterprises"
      ],
      buttonText: "Get Involved",
      reverse: false
    }
  ];

  return (
    <section className={styles['travelCards']}>
      <div className={styles['container']}>
        <div className={styles['header']}>
          <h1 className={styles['mainTitle']}>
            Destinations that make <span className={styles['highlight']}>a difference</span>
          </h1>
        </div>

        <div className={styles['cards']}>
          {cards.map((card) => (
            <div 
              key={card.id} 
              className={`${styles['card']} ${card.reverse ? styles['reverse'] : ''}`}
            >
              <div className={styles['imageSection']}>
                <div 
                  className={styles['image']}
                  style={{ backgroundImage: `url(${card.image})` }}
                >
                  <div className={styles['imageOverlay']}></div>
                </div>
                {/* Decorative dots */}
                <div className={styles['decorativeDot']} style={{ 
                  [card.reverse ? 'left' : 'right']: '-40px',
                  top: card.id === 1 ? '50%' : card.id === 2 ? '80%' : '20%'
                }}></div>
              </div>

              <div className={styles['contentSection']}>
                <div className={styles['content']}>
                  <h2 className={styles['title']}>{card.title}</h2>
                  <h3 className={styles['subtitle']}>{card.subtitle}</h3>
                  <p className={styles['description']}>{card.description}</p>

                  <ul className={styles['features']}>
                    {card.features.map((feature, index) => (
                      <li key={index} className={styles['feature']}>
                        <div className={styles['checkIcon']}>
                          <Check size={18} />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button className={styles['button']}>
                    {card.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative path line */}
        <svg className={styles['pathLine']} viewBox="0 0 100 800" preserveAspectRatio="none">
          <path
            d="M 50 0 Q 80 100, 50 200 T 50 400 T 50 600 T 50 800"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="10,10"
            fill="none"
            opacity="0.2"
          />
        </svg>
      </div>
    </section>
  );
};

export default TravelCards;

