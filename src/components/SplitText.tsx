import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string | ((t: number) => number);
  splitType?: 'chars' | 'words' | 'lines' | 'words, chars';
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  textAlign?: React.CSSProperties['textAlign'];
  onLetterAnimationComplete?: () => void;
}

const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 100,
  duration = 0.6,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  tag = 'p',
  textAlign = 'center',
  onLetterAnimationComplete
}) => {
  const ref = useRef<HTMLElement>(null);
  const animationCompletedRef = useRef(false);
  const [fontsLoaded, setFontsLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (document.fonts.status === 'loaded') {
      setFontsLoaded(true);
    } else {
      document.fonts.ready.then(() => {
        setFontsLoaded(true);
      });
    }
  }, []);

  // Custom text splitting function
  const splitTextToChars = (element: HTMLElement) => {
    const text = element.textContent || '';
    element.innerHTML = '';
    
    const chars = text.split('').map((char, index) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.className = 'split-char inline-block';
      span.style.display = 'inline-block';
      return span;
    });
    
    chars.forEach(char => element.appendChild(char));
    return chars;
  };

  const splitTextToWords = (element: HTMLElement) => {
    const text = element.textContent || '';
    element.innerHTML = '';
    
    const words = text.split(' ').map((word, index) => {
      const span = document.createElement('span');
      span.textContent = word;
      span.className = 'split-word inline-block mr-2';
      span.style.display = 'inline-block';
      span.style.marginRight = '0.5rem';
      return span;
    });
    
    words.forEach(word => element.appendChild(word));
    return words;
  };

  useGSAP(
    () => {
      if (!ref.current || !text || !fontsLoaded) return;
      const el = ref.current;

      // Clear existing content
      el.textContent = text;

      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px';
      const sign =
        marginValue === 0
          ? ''
          : marginValue < 0
            ? `-=${Math.abs(marginValue)}${marginUnit}`
            : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      let targets: HTMLElement[] = [];

      // Split text based on type
      if (splitType === 'chars') {
        targets = splitTextToChars(el);
      } else if (splitType === 'words') {
        targets = splitTextToWords(el);
      }

      if (targets.length === 0) return;

      // Set initial state
      gsap.set(targets, from);

      // Create animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
          fastScrollEnd: true,
          onEnter: () => {
            gsap.to(targets, {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              onComplete: () => {
                animationCompletedRef.current = true;
                onLetterAnimationComplete?.();
              }
            });
          }
        }
      });

      return () => {
        ScrollTrigger.getAll().forEach(st => {
          if (st.trigger === el) st.kill();
        });
        tl.kill();
      };
    },
    {
      dependencies: [
        text,
        delay,
        duration,
        ease,
        splitType,
        JSON.stringify(from),
        JSON.stringify(to),
        threshold,
        rootMargin,
        fontsLoaded,
        onLetterAnimationComplete
      ],
      scope: ref
    }
  );

  const renderTag = () => {
    const style: React.CSSProperties = {
      textAlign,
      wordWrap: 'break-word',
      willChange: 'transform, opacity'
    };
    const classes = `split-parent overflow-hidden inline-block whitespace-normal ${className}`;
    
    const props = {
      ref: ref as React.RefObject<any>,
      style,
      className: classes,
      children: text
    };

    switch (tag) {
      case 'h1':
        return React.createElement('h1', props);
      case 'h2':
        return React.createElement('h2', props);
      case 'h3':
        return React.createElement('h3', props);
      case 'h4':
        return React.createElement('h4', props);
      case 'h5':
        return React.createElement('h5', props);
      case 'h6':
        return React.createElement('h6', props);
      case 'span':
        return React.createElement('span', props);
      case 'div':
        return React.createElement('div', props);
      default:
        return React.createElement('p', props);
    }
  };

  return renderTag();
};

export default SplitText;
