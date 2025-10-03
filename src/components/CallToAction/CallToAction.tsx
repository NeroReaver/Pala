import React from 'react';
import { MessageCircle, Users } from 'lucide-react';
import styles from './CallToAction.module.scss';

const CallToAction = (): React.ReactElement => {
  return (
    <section className={styles['callToAction']}>
      <div className={styles['container']}>
        <div className={styles['content']}>
          <div className={styles['textContent']}>
            <h2 className={styles['title']}>
              Join Our <em>Community</em>
            </h2>
            <p className={styles['subtitle']}>
              Connect with like-minded individuals, share resources, and stay updated on Palestinian solidarity efforts. Ask questions, share stories, and be part of the movement.
            </p>
          </div>

          <div className={styles['communitySection']}>
            <div className={styles['communityLinks']}>
              <a 
                href="https://discord.gg/your-server" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles['communityButton']}
              >
                <MessageCircle size={24} />
                <span>Join Discord</span>
              </a>

              <a 
                href="https://reddit.com/r/your-subreddit" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles['communityButton']}
              >
                <Users size={24} />
                <span>Join Reddit</span>
              </a>
            </div>

            <p className={styles['communityNote']}>
              Have questions? Join our community for support, discussions, and updates.
            </p>
          </div>
        </div>
      </div>
      <div className={styles['curvedBottom']}></div>
    </section>
  );
};

export default CallToAction;

