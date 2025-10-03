import React from 'react';
import styles from './Testimonials.module.scss';

interface Testimonial {
  id: number;
  image: string;
  location: string;
  quote: string;
  author: string;
  authorImage: string;
  isVideo?: boolean;
}

const Testimonials = (): React.ReactElement => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      image: "/assets/img/blogImage/blogImage1.webp",
      location: "Tour to Palestine",
      quote: "Our son saw the Palestinian heritage for the first time. Thanks for organizing this cultural experience — it was magical.",
      author: "Sarah Johnson",
      authorImage: "/assets/img/placeholder.jpg"
    },
    {
      id: 2,
      location: "Tour to Jerusalem",
      quote: "Before, I was hesitant about visiting the Middle East. The team not only created the perfect itinerary but also provided 24/7 support. I felt safe and had incredible emotions.",
      author: "Maria Rodriguez",
      authorImage: "/assets/img/placeholder.jpg"
    },
    {
      id: 3,
      image: "/assets/img/blogImage/blogImage2.webp",
      location: "Tour \"Heart of Palestine\"",
      quote: "We stood in the ancient streets of Jerusalem... The guides knew exactly where to take us.",
      author: "David Chen",
      authorImage: "/assets/img/placeholder.jpg",
      isVideo: true
    }
  ];

  return (
    <section className={styles['testimonials']}>
      <div className={styles['container']}>
        <div className={styles['header']}>
          <h2 className={styles['title']}>
            Don't believe this is possible? <span className={styles['subtitle']}>Stories of our travelers</span>
          </h2>
        </div>

        <div className={styles['testimonialsGrid']}>
          {/* Large vertical card */}
          <div className={`${styles['testimonialCard']} ${styles['large']}`}>
            <div className={styles['imageSection']}>
              <div 
                className={styles['image']}
                style={{ backgroundImage: `url(${testimonials[0].image})` }}
              >
                <div className={styles['locationTag']}>
                  {testimonials[0].location}
                </div>
              </div>
            </div>
            <div className={styles['contentSection']}>
              <div className={styles['authorInfo']}>
                <img 
                  src={testimonials[0].authorImage} 
                  alt={testimonials[0].author}
                  className={styles['authorImage']}
                />
                <div className={styles['quote']}>
                  "{testimonials[0].quote}"
                </div>
              </div>
            </div>
          </div>

          {/* Right column with two smaller cards */}
          <div className={styles['rightColumn']}>
            {/* Top right card */}
            <div className={`${styles['testimonialCard']} ${styles['small']}`}>
              <div className={styles['locationTag']}>
                {testimonials[1].location}
              </div>
              <div className={styles['contentSection']}>
                <div className={styles['authorInfo']}>
                  <img 
                    src={testimonials[1].authorImage} 
                    alt={testimonials[1].author}
                    className={styles['authorImage']}
                  />
                  <div className={styles['quote']}>
                    "{testimonials[1].quote}"
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom right card */}
            <div className={`${styles['testimonialCard']} ${styles['small']}`}>
              <div className={styles['imageSection']}>
                <div 
                  className={styles['image']}
                  style={{ backgroundImage: `url(${testimonials[2].image})` }}
                >
                  {testimonials[2].isVideo && (
                    <div className={styles['playButton']}>
                      <div className={styles['playIcon']}></div>
                    </div>
                  )}
                  <div className={styles['locationTag']}>
                    {testimonials[2].location}
                  </div>
                </div>
              </div>
              <div className={styles['contentSection']}>
                <div className={styles['authorInfo']}>
                  <img 
                    src={testimonials[2].authorImage} 
                    alt={testimonials[2].author}
                    className={styles['authorImage']}
                  />
                  <div className={styles['quote']}>
                    "{testimonials[2].quote}"
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
