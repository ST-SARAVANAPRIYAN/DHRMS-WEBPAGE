import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Github, Heart, Sparkles } from 'lucide-react';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  isDark: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ isDark }) => {
  const heroRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const logo = logoRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const description = descriptionRef.current;
    const buttons = buttonsRef.current;
    const scrollIndicator = scrollIndicatorRef.current;

    if (!hero || !logo || !title || !subtitle || !description || !buttons || !scrollIndicator) return;

    // Helper function to split text into characters while preserving styles
    const splitTextToChars = (element: HTMLElement) => {
      const text = element.textContent || '';
      element.innerHTML = '';
      
      const chars = text.split('').map((char, index) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.className = 'hero-char inline-block';
        span.style.display = 'inline-block';
        span.style.fontSize = 'inherit';
        span.style.fontWeight = 'inherit';
        span.style.color = 'inherit';
        span.style.background = 'inherit';
        span.style.backgroundClip = 'inherit';
        span.style.webkitBackgroundClip = 'inherit';
        span.style.webkitTextFillColor = 'inherit';
        return span;
      });
      
      chars.forEach(char => element.appendChild(char));
      return chars;
    };

    // Split title and subtitle into characters
    const titleChars = splitTextToChars(title);
    const subtitleChars = splitTextToChars(subtitle);

    // Initial setup - hide all elements
    gsap.set([logo, description, buttons, scrollIndicator], {
      opacity: 0,
      y: 50
    });

    gsap.set(logo, { scale: 0, rotation: -180 });
    
    // Set initial state for title characters
    gsap.set(titleChars, { 
      opacity: 0, 
      y: 100, 
      rotation: 45, 
      scale: 0,
      transformOrigin: 'center bottom'
    });

    // Set initial state for subtitle characters with varied positions
    subtitleChars.forEach((char, i) => {
      gsap.set(char, { 
        opacity: 0, 
        y: gsap.utils.random(-100, 100), 
        x: gsap.utils.random(-80, 80),
        rotation: gsap.utils.random(-45, 45),
        scale: 0.2
      });
    });

    // Main timeline
    const tl = gsap.timeline({ delay: 0.5 });

    // Logo entrance with bounce
    tl.to(logo, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 1.2,
      ease: 'back.out(1.7)',
    })
    // Title characters animation
    .to(titleChars, {
      opacity: 1,
      y: 0,
      rotation: 0,
      scale: 1,
      stagger: 0.15,
      duration: 0.8,
      ease: 'back.out(2)',
    }, '-=0.3')
    // Subtitle characters animation with more dramatic effects
    .to(subtitleChars, {
      opacity: 1,
      y: 0,
      x: 0,
      rotation: 0,
      scale: 1,
      stagger: 0.05,
      duration: 0.7,
      ease: 'back.out(1.5)'
    }, '-=0.1')
    // Description
    .to(description, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.2')
    // Buttons with stagger
    .to(buttons.children, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'back.out(1.7)'
    }, '-=0.3')
    // Scroll indicator
    .to(scrollIndicator, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out'
    }, '-=0.2');

    // Continuous animations
    gsap.to(logo.querySelector('.heart-icon'), {
      scale: 1.1,
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: 'power2.inOut'
    });

    gsap.to(scrollIndicator, {
      y: 10,
      duration: 1.5,
      yoyo: true,
      repeat: -1,
      ease: 'power2.inOut'
    });

    // Enhanced glow effects for both title and subtitle
    gsap.to(title, {
      filter: 'drop-shadow(0 8px 50px rgba(255, 215, 0, 0.9)) drop-shadow(0 0 80px rgba(255, 20, 147, 0.7))',
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 1.5
    });

    // Simple, performance-friendly subtitle glow animation
    gsap.to(subtitle, {
      filter: 'drop-shadow(0 30px 100px rgba(0, 245, 255, 0.9)) drop-shadow(0 0 200px rgba(255, 0, 255, 0.8)) drop-shadow(0 0 300px rgba(255, 255, 0, 0.7))',
      duration: 4,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 2.5
    });

    // Parallax effect for hero content
    gsap.to(hero, {
      yPercent: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      tl.kill();
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      gsap.to(window, {
        duration: 1,
        scrollTo: element,
        ease: 'power2.inOut'
      });
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br transition-all duration-500 ${
        isDark 
          ? 'from-gray-900 via-purple-900/20 to-blue-900/20' 
          : 'from-blue-50 via-purple-50/50 to-pink-50/50'
      }`} />
      
      {/* Floating elements */}
      <div className="absolute inset-0">
        <Sparkles className="absolute top-20 left-10 w-6 h-6 text-blue-400/30 animate-pulse" />
        <Sparkles className="absolute top-40 right-20 w-4 h-4 text-purple-400/40 animate-ping" />
        <Sparkles className="absolute bottom-32 left-32 w-5 h-5 text-pink-400/30 animate-bounce" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Logo Animation */}
        <div ref={logoRef} className="mb-8">
          <div className={`inline-flex items-center justify-center w-28 h-28 rounded-full ${
            isDark ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-blue-500 to-purple-500'
          } shadow-2xl border-4 border-white/20`}>
            <Heart className="heart-icon w-14 h-14 text-white" />
          </div>
        </div>

        {/* Main Title with Advanced Animation - MASSIVE SIZE */}
        <div ref={titleRef} className="mb-8">
          <h1 className="text-9xl md:text-11xl lg:text-12xl xl:text-13xl 2xl:text-14xl font-black leading-none"
              style={{ 
                background: 'linear-gradient(45deg, #fbbf24, #ef4444, #ec4899, #a855f7, #3b82f6)',
                backgroundSize: '400% 400%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                textShadow: '0 0 60px rgba(255, 215, 0, 0.9), 0 0 120px rgba(255, 20, 147, 0.7)',
                filter: 'drop-shadow(0 12px 40px rgba(255, 20, 147, 0.6)) drop-shadow(0 0 80px rgba(251, 191, 36, 0.5))',
                animation: 'gradient 3s ease infinite'
              }}>
            DHRMS
          </h1>
        </div>

        {/* Subtitle with Character-by-Character Animation - ABSOLUTELY GIGANTIC SIZE */}
        <div ref={subtitleRef} className="mb-12">
          <p className="text-10xl md:text-12xl lg:text-16xl xl:text-18xl 2xl:text-20xl font-black leading-tight"
             style={{
               background: 'linear-gradient(45deg, #00f5ff, #ff00ff, #ffff00, #00ff00, #ff6600, #6600ff, #ff0066)',
               backgroundSize: '800% 800%',
               WebkitBackgroundClip: 'text',
               backgroundClip: 'text',
               WebkitTextFillColor: 'transparent',
               color: 'transparent',
               textShadow: '0 0 150px rgba(0, 245, 255, 0.9), 0 0 300px rgba(255, 0, 255, 0.8), 0 0 450px rgba(255, 255, 0, 0.6)',
               filter: 'drop-shadow(0 30px 100px rgba(0, 245, 255, 0.9)) drop-shadow(0 0 200px rgba(255, 0, 255, 0.8)) drop-shadow(0 0 250px rgba(255, 255, 0, 0.7))',
               fontSize: 'clamp(3rem, 12vw, 18rem)'
             }}>
            Digital Health Record Management System
          </p>
        </div>

        {/* Description */}
        <p
          ref={descriptionRef}
          className={`text-lg md:text-xl mb-12 max-w-4xl mx-auto leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-700'
          }`}
        >
          A comprehensive healthcare management system for migrant workers in Kerala, 
          providing unified health records, AI-powered predictions, and telemedicine services.
        </p>

        {/* CTA Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <button
            onClick={() => scrollToSection('timeline')}
            className="hero-btn px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            Explore Journey
          </button>
          
          <button
            onClick={() => window.open('https://github.com/nareshdharmaraj/dhrms_sih2025', '_blank')}
            className={`hero-btn px-10 py-5 border-2 rounded-full font-semibold text-lg transition-all duration-300 flex items-center gap-2 hover:scale-105 ${
              isDark 
                ? 'border-gray-600 text-gray-300 hover:bg-gray-800' 
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Github className="w-5 h-5" />
            View Code
          </button>
        </div>

        {/* Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={() => scrollToSection('timeline')}
        >
          <div className={`${isDark ? 'text-gray-400' : 'text-gray-500'} hover:text-blue-500 transition-colors`}>
            <ArrowDown className="w-8 h-8" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
