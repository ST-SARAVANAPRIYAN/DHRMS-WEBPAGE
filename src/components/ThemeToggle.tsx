import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, onToggle }) => {
  const toggleVariants = {
    light: {
      x: 2,
      transition: { type: "spring" as const, stiffness: 500, damping: 30 }
    },
    dark: {
      x: 34,
      transition: { type: "spring" as const, stiffness: 500, damping: 30 }
    }
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: -90 },
    visible: { opacity: 1, scale: 1, rotate: 0 }
  };

  return (
    <motion.button
      onClick={onToggle}
      className={`fixed top-6 right-6 z-50 p-2 rounded-full transition-all duration-300 ${
        isDark 
          ? 'bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-sm' 
          : 'bg-white/80 hover:bg-gray-50/80 backdrop-blur-sm shadow-lg'
      } border ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-16 h-8">
        {/* Toggle track */}
        <div className={`w-full h-full rounded-full transition-colors duration-300 ${
          isDark ? 'bg-purple-600' : 'bg-blue-500'
        }`} />
        
        {/* Toggle thumb */}
        <motion.div
          className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
          variants={toggleVariants}
          animate={isDark ? 'dark' : 'light'}
        >
          <motion.div
            key={isDark ? 'moon' : 'sun'}
            variants={iconVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {isDark ? (
              <Moon className="w-4 h-4 text-purple-600" />
            ) : (
              <Sun className="w-4 h-4 text-blue-500" />
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.button>
  );
};

export default ThemeToggle;
