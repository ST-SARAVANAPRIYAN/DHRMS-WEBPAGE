import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import HeroSection from './components/HeroSection';
import OverviewSection from './components/OverviewSection';
import ProblemSolutionSection from './components/ProblemSolutionSection';
import FeaturesSection from './components/FeaturesSection';
import DownloadSection from './components/DownloadSection';
import ConclusionSection from './components/ConclusionSection';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function App() {
  const { isDark, toggleTheme } = useTheme();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');

  // Custom cursor tracking
  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', mouseMove);
    return () => window.removeEventListener('mousemove', mouseMove);
  }, []);

  // Smooth scroll setup
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const cursorVariants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      scale: 1,
    },
    text: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1.5,
      backgroundColor: isDark ? '#ffffff' : '#000000',
      mixBlendMode: 'difference' as const,
    }
  };

  return (
    <div className={`App ${isDark ? 'dark' : ''}`}>
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-blue-500 rounded-full pointer-events-none z-[9999] hidden md:block"
        variants={cursorVariants}
        animate={cursorVariant}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      />

      {/* Theme Toggle */}
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

      {/* Main Content */}
      <AnimatePresence>
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`min-h-screen transition-colors duration-300 ${
            isDark ? 'bg-gray-900' : 'bg-white'
          }`}
          onMouseEnter={() => setCursorVariant('default')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          {/* Hero Section */}
          <div
            onMouseEnter={() => setCursorVariant('text')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <HeroSection isDark={isDark} />
          </div>

          {/* Overview Section */}
          <OverviewSection isDark={isDark} />

          {/* Problem & Solution Section */}
          <ProblemSolutionSection isDark={isDark} />

          {/* Features Section */}
          <FeaturesSection isDark={isDark} />

          {/* Download App Section */}
          <DownloadSection isDark={isDark} />

          {/* Contributors & Conclusion Section */}
          <ConclusionSection isDark={isDark} />

          {/* Footer */}
          <footer className={`py-8 border-t ${
            isDark 
              ? 'bg-gray-900 border-gray-800 text-gray-400' 
              : 'bg-white border-gray-200 text-gray-600'
          }`}>
            <div className="max-w-7xl mx-auto px-4 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-lg mb-4">
                  © 2025 Team myhealth. DHRMS - Digital Health Record Management System.
                </p>
                <p className="text-sm">
                  Built with ❤️ for migrant workers in Kerala. Problem Statement ID: 25083
                </p>
              </motion.div>
            </div>
          </footer>
        </motion.main>
      </AnimatePresence>

      {/* Loading screen for better UX */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="fixed inset-0 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center z-[10000] pointer-events-none"
        style={{ display: 'none' }}
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full mx-auto mb-4"
          />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold text-white"
          >
            Loading DHRMS...
          </motion.h2>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
