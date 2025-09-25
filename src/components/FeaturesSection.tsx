import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Smartphone, 
  Brain, 
  Video, 
  Watch, 
  BarChart3, 
  Shield,
  ChevronRight,
  Zap,
  Eye,
  MousePointer
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeaturesSectionProps {
  isDark: boolean;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ isDark }) => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const featuresRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  const features = [
    {
      id: 'uhi',
      title: 'Unified Health Identity',
      icon: Smartphone,
      color: 'from-blue-500 to-cyan-500',
      description: 'Revolutionary portable health records system ensuring seamless healthcare access across all providers.',
      details: [
        'Quantum-encrypted blockchain health records',
        'Instant QR/NFC code access in multiple languages',
        'Cross-hospital compatibility with 150+ institutions',
        'Emergency medical information with family contacts',
        'Smart health card with biometric verification'
      ],
      image: '📱',
      stats: { users: '50K+', hospitals: '150+', languages: '5' },
      demoVideo: '/demo-uhi.mp4',
      interactiveElements: ['QR Scanner', 'Health Card', 'Emergency Button']
    },
    {
      id: 'ai',
      title: 'AI-Powered Predictions',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      description: 'Next-generation AI algorithms providing 95%+ accuracy in disease prediction and outbreak prevention.',
      details: [
        'Deep learning disease prediction with 95.2% accuracy',
        'Real-time proximity infection alerts and contact tracing',
        'Advanced outbreak pattern recognition using satellite data',
        'Personalized risk assessment with genetic factors',
        'Preventive care recommendations with lifestyle analysis'
      ],
      image: '🤖',
      stats: { accuracy: '95.2%', predictions: '1M+', alerts: '24/7' },
      demoVideo: '/demo-ai.mp4',
      interactiveElements: ['Risk Calculator', 'Outbreak Map', 'Health Predictions']
    },
    {
      id: 'telemedicine',
      title: 'Telemedicine Platform',
      icon: Video,
      color: 'from-green-500 to-emerald-500',
      description: '4K video consultations with AI-assisted diagnosis and instant digital prescriptions.',
      details: [
        '4K HD video consultations with multi-specialist support',
        'AI-assisted digital prescription system with drug interactions',
        'Real-time vital monitoring integration with IoT devices',
        'Multi-specialist collaboration rooms and second opinions',
        'Instant report generation with voice-to-text capabilities'
      ],
      image: '💻',
      stats: { consultations: '10K+', specialists: '500+', uptime: '99.9%' },
      demoVideo: '/demo-telemedicine.mp4',
      interactiveElements: ['Video Call', 'Prescription Pad', 'Vital Monitor']
    },
    {
      id: 'iot',
      title: 'IoT Health Ecosystem',
      icon: Watch,
      color: 'from-orange-500 to-red-500',
      description: 'Comprehensive IoT integration with smartwatches, sensors, and emergency response systems.',
      details: [
        'Multi-device smartwatch and fitness tracker integration',
        'Continuous vital tracking with anomaly detection',
        'One-touch SOS emergency alerts with GPS location',
        '24/7 activity and sleep pattern monitoring',
        'Smart medication reminders with adherence tracking'
      ],
      image: '⌚',
      stats: { devices: '25+', monitoring: '24/7', response: '<2min' },
      demoVideo: '/demo-iot.mp4',
      interactiveElements: ['Smart Watch', 'Health Sensors', 'Emergency Alert']
    },
    {
      id: 'analytics',
      title: 'Advanced Analytics',
      icon: BarChart3,
      color: 'from-indigo-500 to-purple-500',
      description: 'Comprehensive health analytics with real-time dashboards and predictive insights.',
      details: [
        'Interactive disease heatmap visualization with drill-down',
        'Population health trends analysis with demographic filters',
        'Compliance tracking with automated reporting',
        'Resource allocation optimization using AI algorithms',
        'Predictive analytics with seasonal and geographic patterns'
      ],
      image: '📊',
      stats: { data_points: '50M+', dashboards: '15', insights: 'Real-time' },
      demoVideo: '/demo-analytics.mp4',
      interactiveElements: ['Heat Map', 'Trend Charts', 'AI Insights']
    },
    {
      id: 'security',
      title: 'Military-Grade Security',
      icon: Shield,
      color: 'from-gray-600 to-gray-800',
      description: 'Bank-level security with quantum encryption and zero-trust architecture.',
      details: [
        'AES-256 end-to-end encryption with quantum resistance',
        'Immutable blockchain audit trails for all transactions',
        'Multi-factor biometric authentication (fingerprint, face, voice)',
        'Zero-trust architecture with micro-segmentation',
        'HIPAA, GDPR, and Indian healthcare compliance ready'
      ],
      image: '🔒',
      stats: { encryption: 'Quantum-safe', compliance: '100%', breaches: '0' },
      demoVideo: '/demo-security.mp4',
      interactiveElements: ['Encryption Demo', 'Biometric Auth', 'Audit Trail']
    }
  ];

  // Handle mouse movement for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // GSAP animations
  useEffect(() => {
    const section = featuresRef.current;
    if (!section) return;

    // Setup initial animation
    gsap.set('.feature-showcase-item', { 
      opacity: 0, 
      y: 100, 
      rotationX: 45,
      transformOrigin: 'center bottom'
    });

    // Animate on scroll
    ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      end: 'bottom 30%',
      toggleActions: 'play none none reverse',
      onEnter: () => animateFeatureCards(),
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const animateFeatureCards = () => {
    gsap.to('.feature-showcase-item', {
      opacity: 1,
      y: 0,
      rotationX: 0,
      stagger: {
        each: 0.2,
        from: 'random'
      },
      duration: 1,
      ease: 'back.out(1.7)'
    });
  };

  // Handle card hover with advanced 3D effects
  const handleCardHover = (index: number, isEntering: boolean) => {
    const card = cardRefs.current[index];
    if (!card) return;

    if (isEntering) {
      setHoveredCard(index);
      setActiveFeature(index);
      
      gsap.to(card, {
        scale: 1.05,
        rotationY: 5,
        z: 100,
        duration: 0.4,
        ease: 'power3.out'
      });
      
      gsap.to(card.querySelector('.feature-glow'), {
        opacity: 0.8,
        scale: 1.2,
        duration: 0.4
      });

      gsap.to(card.querySelectorAll('.feature-stat-item'), {
        y: -10,
        stagger: 0.05,
        duration: 0.3,
        ease: 'power2.out'
      });
    } else {
      setHoveredCard(null);
      
      gsap.to(card, {
        scale: 1,
        rotationY: 0,
        z: 0,
        duration: 0.4,
        ease: 'power3.out'
      });
      
      gsap.to(card.querySelector('.feature-glow'), {
        opacity: 0,
        scale: 1,
        duration: 0.4
      });

      gsap.to(card.querySelectorAll('.feature-stat-item'), {
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  };

  return (
    <section 
      id="features" 
      ref={featuresRef}
      className={`py-20 relative overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-white'}`}
    >
      {/* Interactive Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 rounded-full bg-gradient-to-r ${
                features[i % features.length].color
              } animate-pulse`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
        
        {/* Mouse follower effect */}
        {hoveredCard !== null && (
          <div
            className="absolute w-32 h-32 rounded-full pointer-events-none transition-all duration-300 ease-out"
            style={{
              left: mousePosition.x - 64,
              top: mousePosition.y - 64,
              background: `radial-gradient(circle, ${
                isDark 
                  ? 'rgba(59, 130, 246, 0.1) 0%, transparent 70%' 
                  : 'rgba(59, 130, 246, 0.05) 0%, transparent 70%'
              })`,
              transform: 'scale(1.5)'
            }}
          />
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className={`text-6xl md:text-7xl font-bold mb-8 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Revolutionary <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Features
            </span>
          </h2>
          <p className={`text-xl max-w-4xl mx-auto leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Experience the future of healthcare technology with our groundbreaking features 
            designed specifically for migrant workers in Kerala. Hover over each card to explore 
            interactive demonstrations.
          </p>
          
          <div className="flex items-center justify-center mt-8 gap-4">
            <MousePointer className="w-6 h-6 text-blue-500" />
            <span className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Hover to explore • Click to interact
            </span>
            <Eye className="w-6 h-6 text-purple-500" />
          </div>
        </div>

        {/* Interactive Feature Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = activeFeature === index;
            const isHovered = hoveredCard === index;
            
            return (
              <div
                key={feature.id}
                ref={el => { if (el) cardRefs.current[index] = el; }}
                onMouseEnter={() => handleCardHover(index, true)}
                onMouseLeave={() => handleCardHover(index, false)}
                className={`feature-showcase-item relative cursor-pointer group perspective-1000 ${
                  isActive ? 'z-20' : 'z-10'
                }`}
              >
                {/* Glow Effect */}
                <div 
                  className={`feature-glow absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.color} opacity-0 blur-xl transition-all duration-500`}
                />
                
                {/* Main Card */}
                <div className={`relative p-8 rounded-3xl transition-all duration-500 ${
                  isDark 
                    ? 'bg-gray-800/90 backdrop-blur border border-gray-700' 
                    : 'bg-white/90 backdrop-blur border border-gray-200'
                } shadow-2xl hover:shadow-4xl transform-gpu ${
                  isHovered ? 'shadow-blue-500/20' : ''
                }`}>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${feature.color} transform transition-transform duration-300 ${
                      isHovered ? 'scale-110 rotate-12' : ''
                    }`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="text-6xl transform transition-transform duration-300 hover:scale-125">
                      {feature.image}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className={`text-2xl font-bold mb-4 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className={`text-base mb-6 leading-relaxed ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {feature.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {Object.entries(feature.stats).map(([key, value]) => (
                      <div
                        key={key}
                        className={`feature-stat-item text-center p-3 rounded-xl transition-all duration-300 ${
                          isDark ? 'bg-gray-700/50' : 'bg-gray-50'
                        } ${isHovered ? 'bg-opacity-80' : ''}`}
                      >
                        <div className={`text-lg font-bold ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`}>
                          {value}
                        </div>
                        <div className={`text-xs capitalize ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {key.replace('_', ' ')}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Elements */}
                  <div className="space-y-3">
                    <h4 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      <Zap className="w-4 h-4 text-yellow-500" />
                      Interactive Features
                    </h4>
                    
                    {feature.interactiveElements.map((element, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center p-3 rounded-lg transition-all duration-300 cursor-pointer ${
                          isDark 
                            ? 'bg-gray-700/30 hover:bg-gray-600/50' 
                            : 'bg-gray-50 hover:bg-gray-100'
                        } ${isHovered ? 'transform translate-x-2' : ''}`}
                        style={{ transitionDelay: `${idx * 100}ms` }}
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color} mr-3 flex-shrink-0`} />
                        <span className={`text-sm ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          {element}
                        </span>
                        <div className="ml-auto">
                          <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                            isHovered ? 'translate-x-1' : ''
                          } ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Hover Overlay for Active Feature */}
                  {isHovered && (
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.color} opacity-5 pointer-events-none`} />
                  )}
                </div>

                {/* Active Indicator */}
                {isActive && (
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg`}>
                    <Eye className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Feature Details */}
        {activeFeature !== null && (
          <div className={`mt-16 p-8 rounded-3xl ${
            isDark 
              ? 'bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700' 
              : 'bg-gradient-to-r from-white to-gray-50 border border-gray-200'
          } shadow-2xl`}>
            <div className="text-center mb-8">
              <h3 className={`text-3xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Deep Dive: {features[activeFeature].title}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                {features[activeFeature].details.map((detail, index) => (
                  <div
                    key={index}
                    className={`flex items-start p-4 rounded-xl ${
                      isDark ? 'bg-gray-700/30' : 'bg-gray-50'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${features[activeFeature].color} mr-4 flex-shrink-0 mt-2`} />
                    <span className={`text-sm leading-relaxed ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturesSection;
