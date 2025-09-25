import React from 'react';
import { motion } from 'framer-motion';
import { Users, Hospital, MapPin, Globe, Shield, Zap } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface OverviewSectionProps {
  isDark: boolean;
}

const OverviewSection: React.FC<OverviewSectionProps> = ({ isDark }) => {
  const features = [
    {
      icon: Users,
      title: 'Patients',
      description: 'Access personal health records, book appointments, and emergency SOS services.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Hospital,
      title: 'Hospital Staff',
      description: 'Manage patient records, prescriptions, and hospital operations efficiently.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: MapPin,
      title: 'Regional Health Officers',
      description: 'Monitor regional health trends and statistics with real-time data.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Globe,
      title: 'WHO Officials',
      description: 'Global health oversight and policy management with comprehensive analytics.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Shield,
      title: 'Security First',
      description: 'End-to-end encryption with blockchain audit trails for maximum data protection.',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Zap,
      title: 'AI-Powered',
      description: 'Advanced AI predictions for early disease detection and outbreak prevention.',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  };

  return (
    <section id="overview" className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <AnimatedSection animation="slideUp" className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            System <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Overview
            </span>
          </h2>
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            DHRMS serves multiple healthcare stakeholders with a comprehensive, 
            unified platform designed specifically for migrant workers in Kerala.
          </p>
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                className={`relative p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-750' 
                    : 'bg-white hover:bg-gray-50'
                }`}
              >
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className={`text-2xl font-bold mb-4 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {feature.title}
                </h3>
                
                <p className={`text-lg leading-relaxed ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {feature.description}
                </p>

                {/* Hover effect line */}
                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full`} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <AnimatedSection animation="slideUp" delay={0.5} className="mt-20">
          <div className={`rounded-3xl p-12 ${
            isDark 
              ? 'bg-gradient-to-r from-gray-800 to-gray-700' 
              : 'bg-gradient-to-r from-blue-50 to-purple-50'
          }`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className={`text-4xl md:text-5xl font-bold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  5M+
                </motion.div>
                <p className={`text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Migrant Workers Targeted
                </p>
              </div>
              
              <div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className={`text-4xl md:text-5xl font-bold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  24/7
                </motion.div>
                <p className={`text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Healthcare Access
                </p>
              </div>
              
              <div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className={`text-4xl md:text-5xl font-bold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  100%
                </motion.div>
                <p className={`text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Digital Records
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OverviewSection;
