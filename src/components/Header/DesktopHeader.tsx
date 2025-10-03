import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Twitter, Linkedin, Github, Globe, Sun, Moon } from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import styles from './DesktopHeader.module.scss';

const DesktopHeader = (): React.ReactElement => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <img 
            src="/assets/img/FürsErste.png" 
            alt="1Palestine Logo" 
            width={96}
            height={96}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <Link 
            to="/history" 
            className={`${styles.navLink} ${isActive('/history') ? styles.active : ''}`}
          >
            History
          </Link>
          <Link 
            to="/ngos" 
            className={`${styles.navLink} ${isActive('/ngos') ? styles.active : ''}`}
          >
            NGOs
          </Link>
          <Link 
            to="/blog" 
            className={`${styles.navLink} ${isActive('/blog') ? styles.active : ''}`}
          >
            Blog
          </Link>
          <Link 
            to="/events" 
            className={`${styles.navLink} ${isActive('/events') ? styles.active : ''}`}
          >
            Events
          </Link>
          <Link 
            to="/resources" 
            className={`${styles.navLink} ${isActive('/resources') ? styles.active : ''}`}
          >
            Resources
          </Link>
          <Link 
            to="/about" 
            className={`${styles.navLink} ${isActive('/about') ? styles.active : ''}`}
          >
            About
          </Link>
          <Link 
            to="/take-action" 
            className={`${styles.navLink} ${isActive('/take-action') ? styles.active : ''}`}
          >
            Take Action
          </Link>
          <Link 
            to="/testing" 
            className={`${styles.navLink} ${isActive('/testing') ? styles.active : ''}`}
          >
            Testing
          </Link>
          <button
            className={styles.themeToggle}
            onClick={toggleDarkMode}
            title={isDarkMode ? 'Dark Mode Active' : 'Light Mode Active'}
            aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className={styles.mobileMenuButton}
          onClick={toggleMenu}
          aria-label="Toggle mobile menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        <div className={`${styles.mobileNav} ${isMenuOpen ? styles.open : ''}`}>
          {/* Close Button */}
          <button 
            className={styles.mobileCloseButton}
            onClick={toggleMenu}
            aria-label="Close mobile menu"
          >
            <X size={24} />
          </button>

          <div className={styles.mobileNavContent}>
            {/* Navigation Links */}
            <div className={styles.mobileNavLinks}>
              <Link 
                to="/history" 
                className={`${styles.mobileNavLink} ${isActive('/history') ? styles.active : ''}`}
              >
                History
              </Link>
              <Link 
                to="/ngos" 
                className={`${styles.mobileNavLink} ${isActive('/ngos') ? styles.active : ''}`}
              >
                NGOs
              </Link>
              <Link 
                to="/blog" 
                className={`${styles.mobileNavLink} ${isActive('/blog') ? styles.active : ''}`}
              >
                Blog
              </Link>
              <Link 
                to="/events" 
                className={`${styles.mobileNavLink} ${isActive('/events') ? styles.active : ''}`}
              >
                Events
              </Link>
              <Link 
                to="/resources" 
                className={`${styles.mobileNavLink} ${isActive('/resources') ? styles.active : ''}`}
              >
                Resources
              </Link>
              <Link 
                to="/about" 
                className={`${styles.mobileNavLink} ${isActive('/about') ? styles.active : ''}`}
              >
                About
              </Link>
              <Link 
                to="/take-action" 
                className={`${styles.mobileNavLink} ${isActive('/take-action') ? styles.active : ''}`}
              >
                Take Action
              </Link>
              <Link 
                to="/testing" 
                className={`${styles.mobileNavLink} ${isActive('/testing') ? styles.active : ''}`}
              >
                Testing
              </Link>
              <button
                className={styles.mobileThemeToggle}
                onClick={toggleDarkMode}
                title={isDarkMode ? 'Dark Mode Active' : 'Light Mode Active'}
                aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
                <span>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</span>
              </button>
            </div>

            {/* Social Icons */}
            <div className={styles.socialIcons}>
              <a 
                href="#" 
                className={styles.socialIcon}
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="#" 
                className={styles.socialIcon}
                aria-label="Twitter"
              >
                <Twitter size={24} />
              </a>
              <a 
                href="#" 
                className={styles.socialIcon}
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="#" 
                className={styles.socialIcon}
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a 
                href="#" 
                className={styles.socialIcon}
                aria-label="Website"
              >
                <Globe size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export { DesktopHeader };
