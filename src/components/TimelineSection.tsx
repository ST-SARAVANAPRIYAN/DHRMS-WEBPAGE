import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Search, 
  Lightbulb, 
  Code, 
  TestTube, 
  Rocket, 
  CheckCircle,
  Clock,
  Users,
  Target
} from 'lucide-react';
import SplitText from './SplitText';

gsap.registerPlugin(ScrollTrigger);

interface TimelineSectionProps {
  isDark: boolean;
}

const TimelineSection: React.FC<TimelineSectionProps> = ({ isDark }) => {
  const timelineRef = useRef<HTMLElement>(null);
  const timelineItemsRef = useRef<HTMLDivElement[]>([]);

  const timelineData = [
    {
      phase: 'Problem Identification',
      status: 'completed',
      icon: Search,
      title: 'Healthcare Gap Analysis & Research',
      description: 'Comprehensive analysis of healthcare challenges facing 5M+ migrant workers in Kerala',
      details: [
        'Conducted extensive field research with 2000+ migrant workers',
        'Analyzed fragmented health record systems across 150+ hospitals',
        'Identified language barriers and cultural challenges',
        'Documented limited healthcare access in remote areas',
        'Studied disease transmission patterns in worker communities',
        'Researched delayed outbreak detection mechanisms',
        'Collaborated with Kerala Health Department for data insights'
      ],
      color: 'from-red-500 to-orange-500',
      date: 'Phase 1 - Completed',
      duration: '3 months',
      timeline: 'Jan 2024 - Mar 2024',
      progress: 100,
      deliverables: ['Research Report', 'Problem Statement Documentation', 'Stakeholder Analysis']
    },
    {
      phase: 'Solution Design',
      status: 'completed',
      icon: Lightbulb,
      title: 'Comprehensive Solution Architecture',
      description: 'Designed unified health identity system with AI-powered predictions and multi-platform support',
      details: [
        'Architected Unified Health Identity (UHI) system design',
        'Developed AI/ML algorithms for disease prediction',
        'Designed telemedicine platform architecture',
        'Planned IoT integration framework with smartwatch support',
        'Created blockchain security protocols for data protection',
        'Designed multi-language user interfaces (Malayalam, Tamil, Hindi)',
        'Developed government dashboard specifications',
        'Created scalable microservices architecture'
      ],
      color: 'from-blue-500 to-cyan-500',
      date: 'Phase 2 - Completed',
      duration: '4 months',
      timeline: 'Apr 2024 - Jul 2024',
      progress: 100,
      deliverables: ['System Architecture', 'UI/UX Designs', 'Technical Specifications']
    },
    {
      phase: 'Development',
      status: 'current',
      icon: Code,
      title: 'Full-Stack Implementation & Development',
      description: 'Active development of secure, scalable healthcare management platform with real-time capabilities',
      details: [
        '🔄 Flutter mobile application (70% complete)',
        '🔄 Node.js backend API services (85% complete)',
        '🔄 AI/ML prediction models training (60% complete)',
        '🔄 Blockchain security layer implementation (75% complete)',
        '🔄 Telemedicine video calling integration (80% complete)',
        '🔄 IoT device connectivity protocols (65% complete)',
        '🔄 Government dashboard development (90% complete)',
        '🔄 Multi-language localization (55% complete)',
        '✅ Database schema and migrations (100% complete)',
        '✅ Authentication and authorization system (100% complete)'
      ],
      color: 'from-green-500 to-emerald-500',
      date: 'Phase 3 - Active Development',
      duration: '6 months',
      timeline: 'Aug 2024 - Jan 2025',
      progress: 75,
      deliverables: ['Mobile App Beta', 'API Documentation', 'Security Audit Report'],
      currentSprint: 'Sprint 12 of 16',
      teamSize: '6 developers',
      technologies: ['Flutter', 'Node.js', 'Python AI/ML', 'Blockchain', 'MongoDB']
    },
    {
      phase: 'Testing & Validation',
      status: 'upcoming',
      icon: TestTube,
      title: 'Quality Assurance & Field Testing',
      description: 'Comprehensive testing with healthcare professionals, migrant workers, and government officials',
      details: [
        'User acceptance testing with 500+ migrant workers',
        'Security penetration testing and vulnerability assessment',
        'Performance optimization and load testing',
        'Healthcare workflow validation with medical professionals',
        'Government dashboard usability testing',
        'AI model accuracy validation with real data',
        'Mobile app compatibility testing across devices',
        'Integration testing with existing hospital systems'
      ],
      color: 'from-purple-500 to-pink-500',
      date: 'Phase 4 - Planned',
      duration: '3 months',
      timeline: 'Feb 2025 - Apr 2025',
      progress: 0,
      deliverables: ['Testing Reports', 'Bug Fix Documentation', 'Performance Metrics']
    },
    {
      phase: 'Deployment',
      status: 'planned',
      icon: Rocket,
      title: 'Production Deployment & Launch',
      description: 'Staged rollout across Kerala with government healthcare systems integration',
      details: [
        'Phase 1: Pilot deployment in 5 districts',
        'Kerala state hospitals integration and training',
        'Migrant worker registration and onboarding',
        'Healthcare provider training programs',
        'Government official dashboard training',
        'Monitoring and support infrastructure setup',
        'Scale to all 14 districts in Kerala',
        'National expansion planning and preparation'
      ],
      color: 'from-indigo-500 to-blue-500',
      date: 'Phase 5 - Production Launch',
      duration: '4 months',
      timeline: 'May 2025 - Aug 2025',
      progress: 0,
      deliverables: ['Production System', 'Training Materials', 'Support Documentation']
    }
  ];

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    // Complex header animation with multiple directions
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.timeline-header',
        start: 'top 85%',
        end: 'bottom 50%',
        toggleActions: 'play none none reverse'
      }
    });

    // Split text animation for title
    gsap.set('.timeline-title .char', { opacity: 0, x: -100, rotation: -45, scale: 0 });
    gsap.set('.timeline-subtitle .word', { opacity: 0, y: 50 });

    headerTl
      .to('.timeline-title .char', {
        opacity: 1,
        x: 0,
        rotation: 0,
        scale: 1,
        stagger: 0.05,
        duration: 0.6,
        ease: 'back.out(2)'
      })
      .to('.timeline-subtitle .word', {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power3.out'
      }, '-=0.3');

    // Advanced timeline items animation
    timelineItemsRef.current.forEach((item, index) => {
      if (!item) return;

      const isEven = index % 2 === 0;
      const direction = isEven ? -1 : 1;

      // Set initial states for complex animations
      gsap.set(item, { opacity: 0 });
      gsap.set(item.querySelector('.timeline-card'), { 
        x: direction * 200, 
        y: 100, 
        rotation: direction * 15,
        scale: 0.6
      });
      gsap.set(item.querySelector('.timeline-icon'), { 
        scale: 0, 
        rotation: -180 
      });
      gsap.set(item.querySelectorAll('.timeline-text'), { 
        opacity: 0,
        x: direction * -50,
        y: 20
      });
      gsap.set(item.querySelectorAll('.timeline-detail'), { 
        opacity: 0,
        x: direction * 30,
        y: -20,
        scale: 0.8
      });
      gsap.set(item.querySelectorAll('.progress-char'), { 
        opacity: 0,
        y: -30,
        rotation: 90
      });

      const itemTl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play none none reverse',
          scrub: false
        }
      });

      // Complex multi-stage animation
      itemTl
        // Phase 1: Card entrance with physics
        .to(item, { opacity: 1, duration: 0.1 })
        .to(item.querySelector('.timeline-card'), {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.8,
          ease: 'elastic.out(1, 0.5)'
        })
        // Phase 2: Icon spin and scale
        .to(item.querySelector('.timeline-icon'), {
          scale: 1,
          rotation: 0,
          duration: 0.6,
          ease: 'back.out(2)'
        }, '-=0.4')
        // Phase 3: Text assembly from multiple directions
        .to(item.querySelectorAll('.timeline-text'), {
          opacity: 1,
          x: 0,
          y: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out'
        }, '-=0.3')
        // Phase 4: Details cascade
        .to(item.querySelectorAll('.timeline-detail'), {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          stagger: 0.06,
          duration: 0.4,
          ease: 'power3.out'
        }, '-=0.2')
        // Phase 5: Progress text character animation
        .to(item.querySelectorAll('.progress-char'), {
          opacity: 1,
          y: 0,
          rotation: 0,
          stagger: 0.02,
          duration: 0.3,
          ease: 'bounce.out'
        }, '-=0.1');

      // Continuous hover effects
      item.addEventListener('mouseenter', () => {
        gsap.to(item.querySelector('.timeline-card'), {
          scale: 1.02,
          y: -5,
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(item.querySelector('.timeline-icon'), {
          rotation: 360,
          scale: 1.1,
          duration: 0.5,
          ease: 'power2.out'
        });
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(item.querySelector('.timeline-card'), {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(item.querySelector('.timeline-icon'), {
          rotation: 0,
          scale: 1,
          duration: 0.5,
          ease: 'power2.out'
        });
      });
    });

    // Animated connecting line with segments
    gsap.set('.timeline-line', { scaleY: 0, transformOrigin: 'top' });
    gsap.to('.timeline-line', {
      scaleY: 1,
      duration: 3,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 70%',
        end: 'bottom 30%',
        scrub: 1
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'current':
        return <Clock className="w-5 h-5 text-blue-500 animate-pulse" />;
      default:
        return <Target className="w-5 h-5 text-gray-400" />;
    }
  };



  return (
    <section 
      id="timeline"
      ref={timelineRef}
      className={`py-20 relative ${isDark ? 'bg-gray-900' : 'bg-white'}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute top-1/2 right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-green-500/10 rounded-full blur-lg animate-pulse delay-500" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Enhanced Section Header */}
        <div className="timeline-header text-center mb-24">
          <div className="mb-8">
            <SplitText
              text="Project "
              tag="h2"
              className={`text-6xl md:text-8xl font-bold inline ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
              delay={120}
              duration={0.8}
              ease="back.out(1.7)"
              splitType="chars"
              from={{ opacity: 0, y: 80, rotation: -20, scale: 0.5 }}
              to={{ opacity: 1, y: 0, rotation: 0, scale: 1 }}
              threshold={0.8}
              rootMargin="0px"
              textAlign="center"
            />
            <SplitText
              text="Timeline"
              tag="span"
              className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
              delay={100}
              duration={1.0}
              ease="elastic.out(1, 0.5)"
              splitType="chars"
              from={{ opacity: 0, y: -100, rotation: 45, scale: 0 }}
              to={{ opacity: 1, y: 0, rotation: 0, scale: 1 }}
              threshold={0.8}
              rootMargin="0px"
              textAlign="center"
            />
          </div>
          
          <SplitText
            text="From problem identification to nationwide deployment - a revolutionary journey transforming healthcare for migrant workers"
            tag="p"
            className={`text-2xl max-w-4xl mx-auto leading-relaxed ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
            delay={60}
            duration={0.6}
            ease="power2.out"
            splitType="words"
            from={{ opacity: 0, y: 30, x: -20 }}
            to={{ opacity: 1, y: 0, x: 0 }}
            threshold={0.6}
            rootMargin="0px"
            textAlign="center"
          />
        </div>

        {/* Enhanced Timeline Container */}
        <div className="relative">
          {/* Main Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-2 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 origin-top scale-y-0 timeline-line rounded-full shadow-lg" />
          
          {/* Timeline Progress Dots */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            {timelineData.map((_, index) => (
              <div
                key={index}
                className={`w-6 h-6 rounded-full border-4 ${
                  isDark ? 'border-gray-900' : 'border-white'
                } bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg`}
                style={{ top: `${index * 25}%`, position: 'absolute', marginTop: '2rem' }}
              />
            ))}
          </div>

          {/* Timeline Items */}
          <div className="space-y-32">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.phase}
                  ref={el => { if (el) timelineItemsRef.current[index] = el; }}
                  className="relative flex items-stretch"
                >
                  {/* Central Icon */}
                  <div className="absolute left-1/2 top-8 transform -translate-x-1/2 z-20">
                    <div className={`timeline-icon w-16 h-16 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center shadow-2xl border-4 ${
                      isDark ? 'border-gray-900' : 'border-white'
                    }`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`timeline-card w-full max-w-lg ${isLeft ? 'mr-auto pr-16' : 'ml-auto pl-16'}`}>
                    <div className={`p-8 rounded-3xl shadow-2xl border backdrop-blur-sm ${
                      isDark 
                        ? 'bg-gray-800/90 border-gray-700 hover:bg-gray-800' 
                        : 'bg-white/90 border-gray-200 hover:bg-white'
                    } transition-all duration-500 hover:shadow-3xl`}>
                      
                      {/* Phase Badge */}
                      <div className="flex items-center justify-between mb-6">
                        <div className={`px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r ${item.color} text-white shadow-lg`}>
                          {item.phase}
                        </div>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(item.status)}
                          <span className={`text-sm font-medium ${
                            item.status === 'completed' ? 'text-green-500' :
                            item.status === 'current' ? 'text-blue-500' : 'text-gray-500'
                          }`}>
                            {item.status === 'completed' ? 'Completed' :
                             item.status === 'current' ? 'In Progress' : 'Planned'}
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className={`timeline-text text-3xl font-bold mb-4 ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className={`timeline-text text-lg mb-6 leading-relaxed ${
                        isDark ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {item.description}
                      </p>

                      {/* Timeline Info Cards */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className={`timeline-text p-4 rounded-xl border ${
                          isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                        }`}>
                          <div className={`text-xs font-medium mb-1 uppercase tracking-wide ${
                            isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            Timeline
                          </div>
                          <div className={`text-lg font-bold ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            {item.timeline}
                          </div>
                        </div>
                        <div className={`timeline-text p-4 rounded-xl border ${
                          isDark ? 'bg-gray-700/50 border-gray-600' : 'bg-gray-50 border-gray-200'
                        }`}>
                          <div className={`text-xs font-medium mb-1 uppercase tracking-wide ${
                            isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            Duration
                          </div>
                          <div className={`text-lg font-bold ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            {item.duration}
                          </div>
                        </div>
                      </div>

                      {/* Progress Indicator with Animation */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className={`progress-char font-bold text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            Progress
                          </span>
                          <span className={`progress-char font-bold text-2xl ${
                            item.status === 'completed' ? 'text-green-500' :
                            item.status === 'current' ? 'text-blue-500' : 'text-gray-400'
                          }`}>
                            {item.progress}%
                          </span>
                        </div>
                        <div className={`relative h-4 rounded-full overflow-hidden ${
                          isDark ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          <div 
                            className={`absolute inset-y-0 left-0 bg-gradient-to-r ${item.color} rounded-full transition-all duration-2000 ease-out`}
                            style={{ width: `${item.progress}%` }}
                          />
                          <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse`} />
                        </div>
                      </div>

                      {/* Current Development Status (only for current phase) */}
                      {item.status === 'current' && item.currentSprint && (
                        <div className={`p-6 rounded-xl mb-6 border-l-4 ${
                          isDark ? 'bg-blue-900/30 border-blue-500' : 'bg-blue-50 border-blue-500'
                        }`}>
                          <h4 className={`font-bold text-lg mb-4 ${
                            isDark ? 'text-blue-300' : 'text-blue-800'
                          }`}>
                            🚀 Current Development Status
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="timeline-detail">
                              <div className={`font-bold mb-2 ${
                                isDark ? 'text-blue-400' : 'text-blue-700'
                              }`}>
                                Sprint Progress
                              </div>
                              <div className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                {item.currentSprint}
                              </div>
                            </div>
                            <div className="timeline-detail">
                              <div className={`font-bold mb-2 ${
                                isDark ? 'text-blue-400' : 'text-blue-700'
                              }`}>
                                Team Size
                              </div>
                              <div className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                {item.teamSize}
                              </div>
                            </div>
                            <div className="timeline-detail">
                              <div className={`font-bold mb-2 ${
                                isDark ? 'text-blue-400' : 'text-blue-700'
                              }`}>
                                Tech Stack
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {item.technologies?.map((tech, idx) => (
                                  <span 
                                    key={idx}
                                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                                      isDark 
                                        ? 'bg-blue-800/60 text-blue-200' 
                                        : 'bg-blue-200 text-blue-800'
                                    }`}
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Title */}
                      <h3 className={`text-2xl font-bold mb-3 ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className={`text-lg mb-6 ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {item.description}
                      </p>

                      {/* Details */}
                      <div className="space-y-3 mb-6">
                        {item.details.map((detail, detailIndex) => (
                          <div
                            key={detailIndex}
                            className="timeline-detail opacity-0 transform translate-y-4 flex items-start"
                          >
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color} mr-3 flex-shrink-0 mt-2`} />
                            <span className={`text-sm leading-relaxed ${
                              isDark ? 'text-gray-300' : 'text-gray-700'
                            }`}>
                              {detail}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Deliverables */}
                      <div className={`p-4 rounded-lg ${
                        isDark ? 'bg-gray-700/30' : 'bg-gray-50'
                      }`}>
                        <h4 className={`text-sm font-semibold mb-3 ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          Key Deliverables
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {item.deliverables.map((deliverable, idx) => (
                            <span 
                              key={idx}
                              className={`px-3 py-1 rounded-full text-xs font-medium ${
                                item.status === 'completed'
                                  ? 'bg-green-100 text-green-700'
                                  : item.status === 'current'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-gray-200 text-gray-600'
                              }`}
                            >
                              {deliverable}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Icon */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                    <div className={`timeline-icon w-16 h-16 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg border-4 ${
                      isDark ? 'border-gray-900' : 'border-white'
                    }`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Empty Space */}
                  <div className="w-5/12" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Status */}
        <div className={`mt-20 p-8 rounded-2xl text-center ${
          isDark 
            ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-700/50' 
            : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'
        }`}>
          <div className="flex items-center justify-center mb-6">
            <Users className="w-8 h-8 text-blue-500 mr-3" />
            <h3 className={`text-2xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Current Development Status
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                75%
              </div>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Development Complete
              </p>
            </div>
            
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                4/5
              </div>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Phases Completed
              </p>
            </div>
            
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Q2 2025
              </div>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Expected Launch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
