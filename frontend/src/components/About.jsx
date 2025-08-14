import React from 'react';
import { Phone, Award, Heart, Users, Calendar, Leaf, Waves } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock';

const About = () => {
  const { t } = useLanguage();

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      className="py-20 relative"
      style={{
        background: `
          linear-gradient(rgba(236, 254, 255, 0.95), rgba(240, 253, 250, 0.9)),
          url('${mockData.heroImages.secondary}')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <Leaf size={60} className="text-emerald-400" />
      </div>
      <div className="absolute bottom-10 left-10 opacity-20">
        <Waves size={80} className="text-teal-400" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Heart size={32} className="text-teal-500" />
              <h2 className="heading-1 gradient-text">{t('aboutTitle')}</h2>
              <Heart size={32} className="text-teal-500" />
            </div>
            <p className="body-large max-w-2xl mx-auto text-gray-600">
              {t('aboutSubtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Founder Image and Credentials */}
            <div className="space-y-6">
              <div 
                className="voice-card accent-teal hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(240, 253, 250, 0.1), rgba(240, 253, 250, 0.05)),
                    url('${mockData.heroImages.luxury}')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <img
                    src={mockData.founder.image}
                    alt={mockData.founder.name}
                    className="w-full h-80 object-cover rounded-lg mb-6 shadow-lg"
                    onError={(e) => {
                      console.log('Image failed to load:', e.target.src);
                      e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80';
                    }}
                  />
                  <div className="text-center">
                    <h3 className="voice-card-title">{mockData.founder.name}</h3>
                    <p className="caption mb-4 text-teal-600">{mockData.founder.title}</p>
                    
                    {/* Credentials */}
                    <div className="flex flex-wrap justify-center gap-2">
                      {mockData.founder.credentials.map((credential, index) => (
                        <span key={index} className="btn-tag text-xs">{credential}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="voice-card accent-emerald text-center hover-lift">
                  <Users size={24} className="mx-auto mb-2 text-emerald-500" />
                  <h4 className="heading-3">1000+</h4>
                  <p className="caption text-gray-600">{t('clientsTransformed')}</p>
                </div>
                <div className="voice-card accent-cyan text-center hover-lift">
                  <Award size={24} className="mx-auto mb-2 text-cyan-500" />
                  <h4 className="heading-3">15+</h4>
                  <p className="caption text-gray-600">{t('yearsExperience')}</p>
                </div>
              </div>
            </div>

            {/* Bio and Approach */}
            <div className="space-y-6">
              <div 
                className="voice-card hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)),
                    url('https://images.unsplash.com/photo-1488345979593-09db0f85545f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHNwYSUyMHRyZWF0bWVudHxlbnwwfHx8Ymx1ZXwxNzU1MTM1NDg4fDA&ixlib=rb-4.1.0&q=85')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <div className="flex items-start space-x-3 mb-4">
                    <Heart size={24} className="text-teal-500" />
                    <div>
                      <h3 className="voice-card-title">{t('personalApproach')}</h3>
                    </div>
                  </div>
                  <p className="voice-card-description mb-4">
                    {mockData.founder.bio}
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2 bg-teal-500"></div>
                      <p className="body-small">Personalized bio-resonance testing for each client</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2 bg-emerald-500"></div>
                      <p className="body-small">Nutritionist-selected treatment protocols</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2 bg-cyan-500"></div>
                      <p className="body-small">Comprehensive support throughout your healing journey</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Philosophy */}
              <div 
                className="voice-card accent-emerald hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(236, 254, 255, 0.95), rgba(240, 253, 250, 0.9)),
                    url('https://images.unsplash.com/photo-1615385164509-79243b513da2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHx3ZWxsbmVzcyUyMHNwYSUyMHRyZWF0bWVudHxlbnwwfHx8Ymx1ZXwxNzU1MTM1NDg4fDA&ixlib=rb-4.1.0&q=85')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <h3 className="voice-card-title mb-4 gradient-text">{t('healingPhilosophy')}</h3>
                  <blockquote className="body-large italic mb-4 text-gray-700">
                    "{mockData.company.philosophy}"
                  </blockquote>
                  <p className="voice-card-description">
                    Every client receives a unique treatment plan based on comprehensive bio-resonance analysis. 
                    We don't believe in one-size-fits-all solutions - your wellness journey is as individual as you are.
                  </p>
                </div>
              </div>

              {/* Specializations */}
              <div className="voice-card accent-cyan hover-lift">
                <h3 className="voice-card-title mb-4 gradient-text">{t('areasOfExpertise')}</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="body-small font-medium text-teal-700">{t('medicalConditions')}</p>
                    <ul className="space-y-1">
                      <li className="caption text-gray-600">• Arthritis & Joint Health</li>
                      <li className="caption text-gray-600">• Diabetes Management</li>
                      <li className="caption text-gray-600">• Anxiety & Depression</li>
                      <li className="caption text-gray-600">• Weight Loss & Metabolism</li>
                    </ul>
                  </div>
                  <div className="space-y-1">
                    <p className="body-small font-medium text-teal-700">{t('wellnessPrograms')}</p>
                    <ul className="space-y-1">
                      <li className="caption text-gray-600">• Detoxification Protocols</li>
                      <li className="caption text-gray-600">• Anti-Aging Treatments</li>
                      <li className="caption text-gray-600">• Immune System Boost</li>
                      <li className="caption text-gray-600">• Beauty & Skincare</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center space-y-4">
                <p className="body-medium text-gray-600">
                  {t('readyToDiscuss')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary px-6 py-3 hover-scale"
                  >
                    <Phone size={18} className="mr-2" />
                    {t('speakWithYuliya')}
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary px-6 py-3 hover-scale"
                  >
                    <Calendar size={18} className="mr-2" />
                    {t('freeConsultation')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;