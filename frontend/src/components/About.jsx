import React from 'react';
import { Phone, Award, Heart, Users, Calendar } from 'lucide-react';
import mockData from '../data/mock';

const About = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-1 mb-4">Meet Yuliya Leshchinskaya</h2>
            <p className="body-large max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Lead Wellness Specialist & Founder of Island of Health
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Founder Image and Credentials */}
            <div className="space-y-6">
              <div className="voice-card accent-purple">
                <img
                  src={mockData.founder.image}
                  alt={mockData.founder.name}
                  className="w-full h-80 object-cover rounded-lg mb-6"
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

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="voice-card accent-blue text-center">
                  <Users size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-blue-400)' }} />
                  <h4 className="heading-3">1000+</h4>
                  <p className="caption">Clients Transformed</p>
                </div>
                <div className="voice-card accent-green text-center">
                  <Award size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-green-400)' }} />
                  <h4 className="heading-3">15+</h4>
                  <p className="caption">Years Experience</p>
                </div>
              </div>
            </div>

            {/* Bio and Approach */}
            <div className="space-y-6">
              <div className="voice-card">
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

              {/* Philosophy */}
              <div className="voice-card accent-orange">
                <h3 className="voice-card-title mb-4">Our Healing Philosophy</h3>
                <blockquote className="body-large italic mb-4" style={{ color: 'var(--text-primary)' }}>
                  "{mockData.company.philosophy}"
                </blockquote>
                <p className="voice-card-description">
                  Every client receives a unique treatment plan based on comprehensive bio-resonance analysis. 
                  We don't believe in one-size-fits-all solutions - your wellness journey is as individual as you are.
                </p>
              </div>

              {/* Specializations */}
              <div className="voice-card accent-grey-200">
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
                    className="btn-primary px-6 py-3"
                  >
                    <Phone size={18} className="mr-2" />
                    Speak with Yuliya
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary px-6 py-3"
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