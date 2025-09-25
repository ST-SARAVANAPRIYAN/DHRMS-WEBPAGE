import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedBackgroundProps {
  isDark: boolean;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ isDark }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Lightweight gradient orbs - CSS-based animations only */}
      <motion.div 
        className={`absolute w-96 h-96 rounded-full opacity-10 blur-3xl ${
          isDark ? 'bg-blue-500' : 'bg-blue-400'
        }`}
        style={{ top: '10%', left: '10%' }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className={`absolute w-80 h-80 rounded-full opacity-8 blur-3xl ${
          isDark ? 'bg-purple-500' : 'bg-purple-400'
        }`}
        style={{ top: '60%', right: '10%' }}
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, 25, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div 
        className={`absolute w-64 h-64 rounded-full opacity-6 blur-3xl ${
          isDark ? 'bg-pink-500' : 'bg-pink-400'
        }`}
        style={{ bottom: '20%', left: '30%' }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Simple floating particles - much fewer and lighter */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 rounded-full ${
            isDark ? 'bg-blue-400/30' : 'bg-blue-600/20'
          }`}
          style={{
            left: `${20 + (i * 15)}%`,
            top: `${30 + (i * 10)}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 8 + (i * 2),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Gentle grid pattern - static, no animation */}
      <div className="absolute inset-0">
        {/* Vertical lines */}
        {[...Array(5)].map((_, i) => (
          <div
            key={`v-${i}`}
            className={`absolute w-px h-full ${
              isDark 
                ? 'bg-gradient-to-b from-blue-500/5 via-purple-500/3 to-transparent' 
                : 'bg-gradient-to-b from-blue-300/5 via-purple-300/3 to-transparent'
            }`}
            style={{ left: `${20 + i * 15}%` }}
          />
        ))}
        
        {/* Horizontal lines */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`h-${i}`}
            className={`absolute w-full h-px ${
              isDark 
                ? 'bg-gradient-to-r from-blue-500/5 via-purple-500/3 to-transparent'
                : 'bg-gradient-to-r from-blue-300/5 via-purple-300/3 to-transparent'
            }`}
            style={{ top: `${25 + i * 25}%` }}
          />
        ))}
      </div>

      {/* Simple decorative shapes */}
      <motion.div 
        className={`absolute top-1/4 right-1/4 w-2 h-2 rounded-full ${
          isDark ? 'bg-blue-400/40' : 'bg-blue-600/30'
        }`}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div 
        className={`absolute bottom-1/3 left-1/3 w-3 h-3 rounded-full ${
          isDark ? 'bg-purple-400/30' : 'bg-purple-600/20'
        }`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
