import React from 'react';
import styles from './NumbersAndFacts.module.scss';

interface StatItem {
  id: number;
  number: string;
  label: string;
  description: string;
  backgroundImage: string;
}

const NumbersAndFacts = (): React.ReactElement => {
  const stats: StatItem[] = [
    {
      id: 1,
      number: "5.4M",
      label: "Palestinian Population",
      description: "Total Palestinian population across the region",
      backgroundImage: "/assets/img/blogImage/blogImage1.webp"
    },
    {
      id: 2,
      number: "750K",
      label: "Refugees",
      description: "Palestinian refugees registered with UNRWA",
      backgroundImage: "/assets/img/blogImage/blogImage2.webp"
    },
    {
      id: 3,
      number: "200+",
      label: "Settlements",
      description: "Israeli settlements in the West Bank",
      backgroundImage: "/assets/img/blogImage/blogImage3.webp"
    },
    {
      id: 4,
      number: "85%",
      label: "Water Control",
      description: "Percentage of water resources controlled by Israel",
      backgroundImage: "/assets/img/blogImage/blogImage4.jpg"
    },
    {
      id: 5,
      number: "75%",
      label: "Unemployment",
      description: "Unemployment rate in Gaza Strip",
      backgroundImage: "/assets/img/blogImage/blogImage5.webp"
    },
    {
      id: 6,
      number: "2.3M",
      label: "Blockaded",
      description: "People living under blockade in Gaza",
      backgroundImage: "/assets/img/blogImage/blogImage6.webp"
    }
  ];


  return (
    <section className={styles['numbersAndFacts']}>
      <div className={styles['container']}>
        <div className={styles['header']}>
          <h2 className={styles['title']}>Numbers & Facts</h2>
          <p className={styles['subtitle']}>
            Key statistics that tell the story of Palestine today
          </p>
        </div>

        <div className={styles['statsGrid']}>
          {stats.map((stat) => (
            <div 
              key={stat.id} 
              className={styles['statCard']}
              style={{ backgroundImage: `url(${stat.backgroundImage})` }}
            >
              <div className={styles['statOverlay']}></div>
              <div className={styles['statContent']}>
                <div className={styles['statNumber']}>
                  {stat.number}
                </div>
                <h3 className={styles['statLabel']}>{stat.label}</h3>
                <p className={styles['statDescription']}>{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles['footer']}>
          <p className={styles['disclaimer']}>
            * Statistics are based on UN, UNRWA, and international organization reports
          </p>
        </div>
      </div>
    </section>
  );
};

export default NumbersAndFacts;
