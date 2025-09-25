import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Heart, Activity, Shield, Users } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500);
      }
    });

    // Initial setup
    gsap.set(['.splash-logo', '.splash-text', '.splash-progress', '.splash-icons'], {
      opacity: 0,
      y: 50
    });

    // Animation sequence
    tl
      // Logo entrance with bounce
      .to('.splash-logo', {
        opacity: 1,
        y: 0,
        scale: 1.2,
        duration: 1,
        ease: 'back.out(1.7)',
      })
      .to('.splash-logo', {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
      // Text fade in
      .to('.splash-text', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.3')
      // Icons staggered entrance
      .to('.splash-icon', {
        opacity: 1,
        y: 0,
        rotation: 360,
        stagger: 0.1,
        duration: 0.6,
        ease: 'back.out(1.7)'
      }, '-=0.5')
      // Progress bar
      .to('.splash-progress', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.3')
      // Loading progress
      .to('.progress-fill', {
        width: '100%',
        duration: 2,
        ease: 'power2.inOut',
        onUpdate: function() {
          setProgress(Math.round(this.progress() * 100));
        }
      }, '-=0.2')
      // Final pulse and fade out
      .to('.splash-logo', {
        scale: 1.1,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
      })
      .to('.splash-container', {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: 'power2.inOut'
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div className="splash-container fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative text-center text-white z-10">
        {/* Logo */}
        <div className="splash-logo mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-white/20 backdrop-blur-lg border border-white/30 shadow-2xl">
            <Heart className="w-16 h-16 text-white animate-pulse" />
          </div>
        </div>

        {/* Text */}
        <div className="splash-text mb-12">
          <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            DHRMS
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-2">
            Digital Health Record Management System
          </p>
          <p className="text-lg text-blue-200">
            Revolutionizing Healthcare for Migrant Workers
          </p>
        </div>

        {/* Icons */}
        <div className="splash-icons flex justify-center space-x-8 mb-12">
          <div className="splash-icon flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-2">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-sm text-blue-200">5M+ Users</span>
          </div>
          <div className="splash-icon flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-2">
              <Shield className="w-6 h-6" />
            </div>
            <span className="text-sm text-blue-200">Secure</span>
          </div>
          <div className="splash-icon flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-2">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-sm text-blue-200">24/7 Care</span>
          </div>
        </div>

        {/* Progress */}
        <div className="splash-progress max-w-xs mx-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-blue-200">Loading System...</span>
            <span className="text-sm text-blue-200 font-mono">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="progress-fill h-full bg-gradient-to-r from-white to-blue-200 rounded-full w-0"
            />
          </div>
        </div>

        {/* Subtitle */}
        <p className="mt-8 text-sm text-blue-300 opacity-70">
          Team myhealth • Problem Statement ID: 25083
        </p>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-br-full" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-full" />
    </div>
  );
};

export default SplashScreen;
