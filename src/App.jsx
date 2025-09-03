import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ErrorBoundary from './components/ErrorBoundary';
import SuspenseWrapper from './components/SuspenseWrapper';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import ScrollProgress from './components/ScrollProgress';
import PerformancePanel from './components/PerformancePanel';

// Lazy loaded components
import { LazyAdmin, LazyResume } from './utils/lazyLoading';

// Hooks
import { useContent } from './hooks/useContent';
import { useDarkMode } from './hooks/useDarkMode';
import { usePerformanceMonitor } from './utils/performanceMonitor';

// Analytics
import { initGA, trackPageView } from './utils/analytics';

// Animation variants
import { pageVariants, pageTransition } from './utils/animations';

// Analytics tracking component
function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return null;
}

function App() {
  const [loading, setLoading] = useState(true);
  const { content, updateContent, resetContent } = useContent();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { init: initPerformanceMonitor } = usePerformanceMonitor();

  useEffect(() => {
    // Initialize Google Analytics
    initGA();
    
    // Initialize Performance Monitoring
    initPerformanceMonitor();
    
    // Simulate loading time for better UX
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [initPerformanceMonitor]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <ErrorBoundary>
      <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
        <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
          <Router>
            <AnalyticsTracker />
            <ScrollProgress />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: isDarkMode ? '#374151' : '#ffffff',
                color: isDarkMode ? '#ffffff' : '#000000',
              },
            }}
          />
          
          <Routes>
            {/* Main Portfolio Route */}
            <Route 
              path="/" 
              element={
                <motion.div
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={pageTransition}
                >
                  <MainPortfolio 
                    content={content}
                    isDarkMode={isDarkMode}
                    toggleDarkMode={toggleDarkMode}
                  />
                </motion.div>
              } 
            />
            
            {/* Resume Preview Route */}
            <Route 
              path="/resume" 
              element={
                <SuspenseWrapper>
                  <LazyResume 
                    content={content}
                    isDarkMode={isDarkMode}
                  />
                </SuspenseWrapper>
              } 
            />
            
            {/* Admin Route */}
            <Route 
              path="/admin" 
              element={
                <SuspenseWrapper>
                  <LazyAdmin 
                    content={content}
                    updateContent={updateContent}
                    resetContent={resetContent}
                    isDarkMode={isDarkMode}
                  />
                </SuspenseWrapper>
              } 
            />
          </Routes>
          
          {/* Performance Panel for Development */}
          <PerformancePanel />
        </Router>
        </div>
      </div>
    </ErrorBoundary>
  );
}function MainPortfolio({ content, isDarkMode, toggleDarkMode }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Header 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode}
          personal={content?.personal}
        />
        
        <main>
          <Hero personal={content?.personal} />
          <Skills skills={content?.skills} />
          <Projects projects={content?.projects} />
          <Experience experience={content?.experience} />
          <Education education={content?.education} />
          <Testimonials testimonials={content?.testimonials} />
          <Blog blog={content?.blog} />
          <Contact personal={content?.personal} />
        </main>
        
        <Footer personal={content?.personal} />
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
