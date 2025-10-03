import React from 'react';
import { Users, Target, Heart, Globe, Award, Shield } from 'lucide-react';
import styles from './About.module.scss';

const About = (): React.ReactElement => {
  return (
    <div className={styles.about}>
      <div className={styles.container}>
        {/* Hero Section */}
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>About 1Palestine</h1>
            <p className={styles.heroSubtitle}>
              A dedicated platform supporting Palestinian NGOs and organizations. 
              We connect global supporters with verified Palestinian causes working for justice, 
              humanitarian aid, and sustainable development.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className={styles.missionSection}>
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <Target size={32} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To amplify Palestinian voices and support verified NGOs working for justice, 
                humanitarian aid, and sustainable development in Palestine and the diaspora.
              </p>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <Heart size={32} />
              </div>
              <h3>Our Vision</h3>
              <p>
                A free Palestine where all people can live with dignity, justice, and peace. 
                We envision a world where Palestinian rights are recognized and protected globally.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className={styles.valuesSection}>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Users size={24} />
              </div>
              <h4>Solidarity</h4>
              <p>Standing in unity with Palestinian people and their struggle for justice.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Shield size={24} />
              </div>
              <h4>Verification</h4>
              <p>Ensuring all organizations and causes are thoroughly verified and legitimate.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Globe size={24} />
              </div>
              <h4>Global Reach</h4>
              <p>Connecting Palestinian causes with supporters worldwide for maximum impact.</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Award size={24} />
              </div>
              <h4>Accountability</h4>
              <p>Maintaining transparency and accountability in all our partnerships and initiatives.</p>
            </div>
          </div>
        </div>

        {/* Story */}
        <div className={styles.storySection}>
          <div className={styles.storyContent}>
            <h2 className={styles.sectionTitle}>Our Story</h2>
            <div className={styles.storyText}>
              <p>
                1Palestine was founded in 2024 with a clear mission: to create a trusted platform 
                that amplifies Palestinian voices and supports verified NGOs working for justice, 
                humanitarian aid, and sustainable development. We recognized the need for a centralized 
                hub where global supporters could discover and support legitimate Palestinian causes.
              </p>
              <p>
                Today, we connect thousands of supporters worldwide with verified Palestinian 
                organizations working on the ground. From emergency relief and medical aid to 
                education, cultural preservation, and advocacy, 1Palestine serves as the bridge 
                between global solidarity and meaningful action for Palestine.
              </p>
            </div>
          </div>
        </div>

        {/* Impact Overview */}
        <div className={styles.statsSection}>
          <h2 className={styles.sectionTitle}>Impact Overview</h2>
          <p className={styles.statsSubtitle}>Since Launching in 2025, we've been growing our community!</p>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>22</div>
              <div className={styles.statLabel}>Projects Launched</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>8,000+</div>
              <div className={styles.statLabel}>Community Members</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>75</div>
              <div className={styles.statLabel}>Events Held</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
