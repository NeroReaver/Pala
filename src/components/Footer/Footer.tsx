import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, MessageCircle, Instagram, Youtube } from 'lucide-react';
import styles from './footer.module.scss';

const Footer = (): React.ReactElement => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main Footer Content */}
        <div className={styles.mainContent}>
          {/* Brand Section */}
          <div className={styles.brandSection}>
            <Link to="/" className={styles.brand}>
              <img 
                src="/assets/img/FürsErste.png" 
                alt="1Palestine Logo" 
                width={236}
                height={236}
              />
            </Link>
            <p className={styles.brandDescription}>
              Supporting Palestinian NGOs and organizations working for justice, 
              peace, and humanitarian aid. Together for a free Palestine.
            </p>
          </div>

          {/* Website Menu */}
          <div className={styles.websiteMenu}>
            <h3>Navigation</h3>
            <ul>
              <li><Link to="/ngos">NGOs</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/resources">Resources</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/take-action">Take Action</Link></li>
            </ul>
          </div>

          {/* Support Menu */}
          <div className={styles.supportMenu}>
            <h3>Support</h3>
            <ul>
              <li><Link to="/donate">Donate</Link></li>
              <li><Link to="/volunteer">Volunteer</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/newsletter">Newsletter</Link></li>
              <li><Link to="/partnership">Partnership</Link></li>
              <li><Link to="/resources">Help Center</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className={styles.socialMedia}>
            <h3>Follow Us</h3>
            <div className={styles.socialIcons}>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://reddit.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Reddit"
              >
                <MessageCircle size={20} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a 
                href="mailto:contact@example.com"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.copyright}>
            <div className={styles.copyrightItem}>
              <span className={styles.copyrightSymbol}>©</span>
              <span>{currentYear} 1Palestine • Est. 2024</span>
            </div>
            <div className={styles.copyrightItem}>
              <span className={styles.copyrightSymbol}>🇵🇸</span>
              <span>Free Palestine</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
