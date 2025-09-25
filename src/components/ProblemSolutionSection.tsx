import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Target, Lightbulb, CheckCircle, ArrowRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface ProblemSolutionSectionProps {
  isDark: boolean;
}

const ProblemSolutionSection: React.FC<ProblemSolutionSectionProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem');

  const problems = [
    {
      title: 'Limited Healthcare Access',
      description: 'Kerala hosts a large migrant population with severely limited access to healthcare services.',
      icon: '🏥'
    },
    {
      title: 'Fragmented Health Records',
      description: 'No unified health record system leads to fragmented, inaccessible patient data.',
      icon: '📋'
    },
    {
      title: 'Disease Transmission Risk',
      description: 'Migrants often act as carriers of infectious diseases, raising community health risks.',
      icon: '🦠'
    },
    {
      title: 'Delayed Outbreak Detection',
      description: 'Lack of monitoring systems results in delayed outbreak detection and response.',
      icon: '⚠️'
    },
    {
      title: 'Inequitable Healthcare',
      description: 'Migrants struggle with treatment access and insurance coverage disparities.',
      icon: '⚖️'
    }
  ];

  const solutions = [
    {
      title: 'Unified Health Identity (UHI)',
      description: 'One worker = one portable, secure health record accessible across all hospitals.',
      icon: '🆔'
    },
    {
      title: 'AI-Powered Predictions',
      description: 'Early disease detection with proximity infection notifications and smart alerts.',
      icon: '🤖'
    },
    {
      title: 'Telemedicine & Digital Prescriptions',
      description: 'Remote consultations with instant, paperless medical records and prescriptions.',
      icon: '💻'
    },
    {
      title: 'IoT Integration',
      description: 'Smartwatch and IoT devices for real-time vitals, SOS alerts, and monitoring.',
      icon: '⌚'
    },
    {
      title: 'Government Dashboards',
      description: 'Disease heatmaps, compliance tracking, and comprehensive health analytics.',
      icon: '📊'
    }
  ];

  const tabVariants = {
    inactive: { 
      opacity: 0.6,
      scale: 0.95,
      transition: { duration: 0.2 }
    },
    active: { 
      opacity: 1,
      scale: 1,
      transition: { duration: 0.2 }
    }
  };

  const contentVariants = {
    hidden: { 
      opacity: 0,
      y: 20,
      transition: { duration: 0.3 }
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, delay: 0.1 }
    }
  };

  return (
    <section id="problem-solution" className={`py-20 ${
      isDark ? 'bg-gray-800' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <AnimatedSection animation="slideUp" className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Problem & <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
              Solution
            </span>
          </h2>
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Understanding the healthcare challenges faced by migrant workers 
            and our innovative solutions to address them.
          </p>
        </AnimatedSection>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className={`flex rounded-2xl p-2 ${
            isDark ? 'bg-gray-700' : 'bg-white'
          } shadow-lg`}>
            <motion.button
              variants={tabVariants}
              animate={activeTab === 'problem' ? 'active' : 'inactive'}
              onClick={() => setActiveTab('problem')}
              className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                activeTab === 'problem'
                  ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                  : isDark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
              Problems
            </motion.button>
            
            <motion.button
              variants={tabVariants}
              animate={activeTab === 'solution' ? 'active' : 'inactive'}
              onClick={() => setActiveTab('solution')}
              className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                activeTab === 'solution'
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg'
                  : isDark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Lightbulb className="w-5 h-5" />
              Solutions
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(activeTab === 'problem' ? problems : solutions).map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94] as const
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  className={`p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                    isDark ? 'bg-gray-700' : 'bg-white'
                  } group cursor-pointer`}
                >
                  {/* Icon */}
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-bold mb-3 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className={`leading-relaxed ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {item.description}
                  </p>

                  {/* Hover indicator */}
                  <div className={`flex items-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    activeTab === 'problem' ? 'text-red-500' : 'text-green-500'
                  }`}>
                    <span className="text-sm font-medium mr-2">
                      {activeTab === 'problem' ? 'Critical Issue' : 'Our Solution'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Impact Preview */}
        <AnimatedSection animation="slideUp" delay={0.5} className="mt-20">
          <div className={`relative overflow-hidden rounded-3xl p-8 md:p-12 ${
            isDark 
              ? 'bg-gradient-to-br from-purple-900/50 to-blue-900/50' 
              : 'bg-gradient-to-br from-purple-100 to-blue-100'
          }`}>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <Target className="w-12 h-12 text-purple-600 mr-4" />
                <h3 className={`text-3xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Expected Impact
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Accessible healthcare for all migrant workers
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Early outbreak detection and prevention
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Improved workforce productivity
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Paperless, eco-friendly operations
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Real-time health dashboards for policy makers
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      Data-driven healthcare decisions
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
