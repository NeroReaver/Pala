// App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DesktopHeader } from './components/Header/DesktopHeader';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import { useParallaxFooterReveal } from './hooks/useScrollReveal';
import Home from './Pages/Home/Home';
import History from './Pages/History/History';
import NGOs from './Pages/NGOs/Components/Grids';
import Blog from './Pages/Blog/Blog';
import BlogGrid from './Pages/Blog/BlogGrid/blogGrid';
import BlogPost from './Pages/Blog/BlogPost/blogPost';
import TakeAction from './Pages/TakeAction/TakeAction';
import About from './Pages/About/About';
import Events from './Pages/Events/Events';
import Resources from './Pages/Resources/Resources';
import Testing from './Pages/Testing/Testing';
import styles from './App.module.scss';

import './fonts/fonts.css';
import { DarkModeProvider } from './contexts/DarkModeContext';
import { autoInitializePlyr } from './utils/plyrInit';
import { useEffect } from 'react';

const AppContent = (): React.ReactElement => {
  const { contentTransform } = useParallaxFooterReveal();

  // Initialize Plyr globally when component mounts
  useEffect(() => {
    autoInitializePlyr();
  }, []);

  return (
    <div className={styles['app']}>
      {/* Header liegt über allem als Overlay */}
      <DesktopHeader />
      
      <div 
        className={styles['contentWrapper']}
        style={{ 
          transform: `translateY(-${contentTransform}px)`,
          transition: contentTransform === 0 ? 'transform 0.3s ease' : 'none'
        }}
      >
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="/ngos" element={<NGOs />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/grid" element={<BlogGrid />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/take-action" element={<TakeAction />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/testing" element={<Testing />} />
        </Routes>
      </div>

    <Footer />
    </div>
  );
};

const App = (): React.ReactElement => {
  return (
    <DarkModeProvider>
      <Router>
        <AppContent />
      </Router>
    </DarkModeProvider>
  );
};

export default App;
