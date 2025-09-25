import React, { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Download, Smartphone, Star, CheckCircle } from 'lucide-react';
import { gsap } from 'gsap';

interface DownloadSectionProps {
  isDark: boolean;
}

const DownloadSection: React.FC<DownloadSectionProps> = ({ isDark }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const controls = useAnimation();


  // GSAP Animations
  useEffect(() => {
    if (isInView && buttonRef.current && phoneRef.current) {
      // Button hover animation
      const button = buttonRef.current;
      
      const handleMouseEnter = () => {
        gsap.to(button, {
          scale: 1.1,
          rotate: 5,
          duration: 0.3,
          ease: "back.out(1.7)"
        });
        
        gsap.to(button.querySelector('.download-icon'), {
          y: -5,
          rotation: 360,
          duration: 0.5,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(button, {
          scale: 1,
          rotate: 0,
          duration: 0.3,
          ease: "back.out(1.7)"
        });
        
        gsap.to(button.querySelector('.download-icon'), {
          y: 0,
          rotation: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      button.addEventListener('mouseenter', handleMouseEnter);
      button.addEventListener('mouseleave', handleMouseLeave);

      // Phone floating animation
      gsap.to(phoneRef.current, {
        y: -20,
        duration: 2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });

      // Pulse animation for features
      gsap.to('.feature-icon', {
        scale: 1.2,
        duration: 1.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.2
      });

      return () => {
        button.removeEventListener('mouseenter', handleMouseEnter);
        button.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [isInView]);

  // Framer Motion animations
  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    }
  };

  const features = [
    { icon: Smartphone, title: "Mobile Ready", description: "Prototype mobile app" },
    { icon: CheckCircle, title: "Basic Features", description: "Core functionality working" },
    { icon: Star, title: "In Development", description: "Continuous improvements" },
    { icon: Download, title: "Beta Version", description: "Testing phase prototype" }
  ];

  const handleDownload = () => {
    // Add click animation
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          // Open download link
          window.open('https://github.com/nareshdharmaraj/dhrms_sih2025/releases/download/dhrms/app-debug.apk', '_blank');
          
          // Success animation
          gsap.to(buttonRef.current, {
            backgroundColor: "#10b981",
            duration: 0.5,
            onComplete: () => {
              gsap.to(buttonRef.current, {
                backgroundColor: "",
                duration: 0.5,
                delay: 1
              });
            }
          });
        }
      });
    }
  };

  return (
    <section 
      ref={containerRef}
      className={`relative py-32 overflow-hidden ${
        isDark 
          ? 'bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20' 
          : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
      }`}
    >
      {/* Lightweight Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Simple floating shapes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-2 h-2 rounded-full ${
              isDark ? 'bg-blue-400/20' : 'bg-blue-500/20'
            }`}
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${20 + (i * 8)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + (i * 0.5),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className={`absolute top-20 left-10 w-72 h-72 rounded-full ${
            isDark ? 'bg-blue-500/10' : 'bg-blue-400/20'
          } blur-3xl`}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className={`absolute bottom-20 right-10 w-96 h-96 rounded-full ${
            isDark ? 'bg-purple-500/10' : 'bg-purple-400/20'
          } blur-3xl`}
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants}>
            <motion.h2 
              className={`text-8xl md:text-9xl font-black mb-8 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
              style={{
                background: isDark 
                  ? 'linear-gradient(45deg, #60a5fa, #a78bfa, #f472b6, #fbbf24)' 
                  : 'linear-gradient(45deg, #3b82f6, #8b5cf6, #ec4899, #f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradient 3s ease infinite',
              }}
            >
              Download App
            </motion.h2>
          </motion.div>
          
          <motion.p 
            variants={itemVariants}
            className={`text-2xl md:text-3xl mb-12 ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            } max-w-4xl mx-auto`}
          >
            Experience the future of DHRMS with our powerful mobile application
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Features */}
          <motion.div variants={containerVariants} initial="hidden" animate={controls}>
            <div className="grid grid-cols-2 gap-8 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className={`p-6 rounded-2xl ${
                    isDark 
                      ? 'bg-white/10 backdrop-blur-lg border border-white/20' 
                      : 'bg-white/80 backdrop-blur-lg border border-white/60'
                  } hover:scale-105 transition-transform duration-300`}
                >
                  <feature.icon 
                    className={`feature-icon w-12 h-12 mb-4 ${
                      isDark ? 'text-blue-400' : 'text-blue-600'
                    }`} 
                  />
                  <h3 className={`text-xl font-bold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {feature.title}
                  </h3>
                  <p className={`text-sm ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants} className="text-center">
              <button
                ref={buttonRef}
                onClick={handleDownload}
                className={`group relative inline-flex items-center px-12 py-6 text-2xl font-bold rounded-2xl ${
                  isDark 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                } shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Download className="download-icon w-8 h-8 mr-4 relative z-10" />
                <span className="relative z-10">Download APK</span>
                
                {/* Ripple effect */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 bg-white/20 transform scale-0 group-active:scale-100 transition-transform duration-200 rounded-2xl" />
                </div>
              </button>
              
              <motion.p
                className={`mt-4 text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Beta Version - Android Prototype
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Right side - Phone Mockup */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            animate={controls}
            className="flex justify-center"
          >
            <div 
              ref={phoneRef}
              className="relative"
            >
              <motion.div
                className={`relative w-80 h-[600px] rounded-[3rem] p-4 ${
                  isDark 
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
                    : 'bg-gradient-to-br from-gray-100 to-gray-200'
                } shadow-2xl border-8 border-gray-800`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                {/* Screen */}
                <div className={`w-full h-full rounded-[2rem] overflow-hidden ${
                  isDark ? 'bg-black' : 'bg-white'
                }`}>
                  <div className="h-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-6 text-white">
                    {/* Status bar */}
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-sm font-semibold">9:41</span>
                      <div className="flex space-x-1">
                        <div className="w-4 h-2 bg-white rounded-sm" />
                        <div className="w-1 h-2 bg-white rounded-sm" />
                        <div className="w-6 h-2 bg-white rounded-sm" />
                      </div>
                    </div>
                    
                    {/* App content mockup */}
                    <div className="text-center">
                      <motion.div
                        className="w-20 h-20 bg-white/20 rounded-2xl mx-auto mb-6 flex items-center justify-center"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        <Smartphone className="w-10 h-10" />
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-2">DHRMS</h3>
                      <p className="text-sm opacity-80 mb-8">Digital Health Records</p>
                      
                      {/* Mock interface elements */}
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            className="h-12 bg-white/20 rounded-xl"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.2 }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Home indicator */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-600 rounded-full" />
              </motion.div>
              
              {/* Floating elements around phone */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-4 h-4 rounded-full ${
                    isDark ? 'bg-blue-400' : 'bg-blue-500'
                  }`}
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${10 + Math.random() * 80}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;
