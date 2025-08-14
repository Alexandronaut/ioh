import React from 'react';
import { Phone, Award, Heart, Users, Calendar, Leaf, Waves } from 'lucide-react';
import mockData from '../data/mock';

const About = () => {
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
          linear-gradient(rgba(255, 249, 242, 0.95), rgba(255, 249, 242, 0.9)),
          url('https://images.unsplash.com/photo-1672841828459-bc913fdcd995?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHx0cm9waWNhbCUyMGlzbGFuZHxlbnwwfHx8fDE3NTUxMjMyMTN8MA&ixlib=rb-4.1.0&q=85')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <Leaf size={60} style={{ color: 'var(--accent-green-400)' }} />
      </div>
      <div className="absolute bottom-10 left-10 opacity-20">
        <Waves size={80} style={{ color: 'var(--accent-blue-400)' }} />
      </div>

      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Heart size={32} style={{ color: 'var(--accent-purple-400)' }} />
              <h2 className="heading-1">Meet Yuliya Leshchinskaya</h2>
              <Heart size={32} style={{ color: 'var(--accent-purple-400)' }} />
            </div>
            <p className="body-large max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Lead Wellness Specialist & Founder of Island of Health
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Founder Image and Credentials */}
            <div className="space-y-6">
              <div 
                className="voice-card accent-purple hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(249, 232, 250, 0.1), rgba(249, 232, 250, 0.05)),
                    url('https://images.pexels.com/photos/221471/pexels-photo-221471.jpeg')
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
                  />
                  <div className="text-center">
                    <h3 className="voice-card-title">{mockData.founder.name}</h3>
                    <p className="caption mb-4">{mockData.founder.title}</p>
                    
                    {/* Credentials */}
                    <div className="flex flex-wrap justify-center gap-2">
                      <span className="btn-tag text-xs">Holistic Healing Expert</span>
                      <span className="btn-tag text-xs">Bio-Resonance Specialist</span>
                      <span className="btn-tag text-xs">Wellness Nutrition</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="voice-card accent-blue text-center hover-lift">
                  <Users size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-blue-400)' }} />
                  <h4 className="heading-3">1000+</h4>
                  <p className="caption">Clients Transformed</p>
                </div>
                <div className="voice-card accent-green text-center hover-lift">
                  <Award size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-green-400)' }} />
                  <h4 className="heading-3">15+</h4>
                  <p className="caption">Years Experience</p>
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
                    url('https://images.unsplash.com/photo-1554424518-336ec861b705?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHx3ZWxsbmVzcyUyMHNwYXxlbnwwfHx8fDE3NTUxMzIzMDh8MA&ixlib=rb-4.1.0&q=85')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <div className="flex items-start space-x-3 mb-4">
                    <Heart size={24} style={{ color: 'var(--accent-purple-400)' }} />
                    <div>
                      <h3 className="voice-card-title">Personal Approach to Wellness</h3>
                    </div>
                  </div>
                  <p className="voice-card-description mb-4">
                    {mockData.founder.bio}
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-blue-400)' }}></div>
                      <p className="body-small">Personalized bio-resonance testing for each client</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-green-400)' }}></div>
                      <p className="body-small">Nutritionist-selected treatment protocols</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-orange-400)' }}></div>
                      <p className="body-small">Comprehensive support throughout your healing journey</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Philosophy */}
              <div 
                className="voice-card accent-orange hover-lift relative overflow-hidden"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(254, 239, 220, 0.95), rgba(254, 239, 220, 0.9)),
                    url('https://images.pexels.com/photos/240526/pexels-photo-240526.jpeg')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="relative z-10">
                  <h3 className="voice-card-title mb-4">Our Healing Philosophy</h3>
                  <blockquote className="body-large italic mb-4" style={{ color: 'var(--text-primary)' }}>
                    "{mockData.company.philosophy}"
                  </blockquote>
                  <p className="voice-card-description">
                    Every client receives a unique treatment plan based on comprehensive bio-resonance analysis. 
                    We don't believe in one-size-fits-all solutions - your wellness journey is as individual as you are.
                  </p>
                </div>
              </div>

              {/* Specializations */}
              <div className="voice-card accent-grey-200 hover-lift">
                <h3 className="voice-card-title mb-4">Areas of Expertise</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="body-small font-medium">Medical Conditions:</p>
                    <ul className="space-y-1">
                      <li className="caption">• Arthritis & Joint Health</li>
                      <li className="caption">• Diabetes Management</li>
                      <li className="caption">• Anxiety & Depression</li>
                      <li className="caption">• Weight Loss & Metabolism</li>
                    </ul>
                  </div>
                  <div className="space-y-1">
                    <p className="body-small font-medium">Wellness Programs:</p>
                    <ul className="space-y-1">
                      <li className="caption">• Detoxification Protocols</li>
                      <li className="caption">• Anti-Aging Treatments</li>
                      <li className="caption">• Immune System Boost</li>
                      <li className="caption">• Beauty & Skincare</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center space-y-4">
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                  Ready to discuss your personalized wellness plan?
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary px-6 py-3 hover-scale"
                  >
                    <Phone size={18} className="mr-2" />
                    Speak with Yuliya
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary px-6 py-3 hover-scale"
                  >
                    <Calendar size={18} className="mr-2" />
                    Free Consultation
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