import React from 'react';
import { Github, ArrowUp } from 'lucide-react';

interface ConclusionSectionProps {
  isDark: boolean;
}

const ConclusionSection: React.FC<ConclusionSectionProps> = ({ isDark }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contributors = [
    'NARESH D',
    'NITHISHA B', 
    'RITHIKA G',
    'SANTHOSH R',
    'SARAVANA PRIYAN S T',
    'SARDHEESH M'
  ];

  return (
    <section id="conclusion" className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Content */}
        <div className="text-center mb-16">
          <h2 className={`text-5xl md:text-6xl font-bold mb-8 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Building the Future of 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Healthcare
            </span>
          </h2>
          
          <p className={`text-xl max-w-4xl mx-auto mb-12 leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            DHRMS represents a revolutionary step forward in healthcare management for migrant workers. 
            Through innovative technology and compassionate design, we're creating a system that ensures 
            no worker is left behind in accessing quality healthcare services.
          </p>

          {/* GitHub Repository Link */}
          <div className="mb-16">
            <a
              href="https://github.com/nareshdharmaraj/dhrms_sih2025"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                isDark 
                  ? 'bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 text-white border border-gray-600' 
                  : 'bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white'
              } shadow-xl hover:shadow-2xl`}
            >
              <Github className="w-6 h-6 mr-3" />
              View Source Code
            </a>
          </div>
        </div>

        {/* Contributors Section */}
        <div className="mb-16">
          <h3 className={`text-4xl font-bold text-center mb-12 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Team <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Contributors
            </span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contributors.map((name, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl text-center border transition-all duration-300 hover:scale-105 ${
                  isDark 
                    ? 'bg-gray-800 border-gray-700 hover:border-blue-500/50' 
                    : 'bg-gray-50 border-gray-200 hover:border-blue-300'
                } shadow-lg hover:shadow-xl`}
              >
                <div className={`text-2xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Stats */}
        <div className={`p-8 rounded-2xl text-center mb-16 ${
          isDark 
            ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-700/50' 
            : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                5M+
              </div>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Migrant Workers Served
              </p>
            </div>
            
            <div>
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                150+
              </div>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Healthcare Facilities
              </p>
            </div>
            
            <div>
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                24/7
              </div>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Healthcare Access
              </p>
            </div>
            
            <div>
              <div className={`text-4xl font-bold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                100%
              </div>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Data Security
              </p>
            </div>
          </div>
        </div>

        {/* Final Call to Action */}
        <div className="text-center">
          <h3 className={`text-3xl font-bold mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Ready to Transform Healthcare?
          </h3>
          
          <p className={`text-lg mb-8 max-w-2xl mx-auto ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Join us in revolutionizing healthcare access for migrant workers across India. 
            Together, we can build a healthier, more inclusive future.
          </p>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className={`inline-flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-110 ${
              isDark 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white' 
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white'
            } shadow-lg hover:shadow-xl`}
          >
            <ArrowUp className="w-5 h-5 mr-2" />
            Back to Top
          </button>
        </div>
      </div>
    </section>
  );
};

export default ConclusionSection;
