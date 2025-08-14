import React, { useState } from 'react';
import { Phone, Clock, Users, Heart, Sparkles, Crown } from 'lucide-react';
import mockData from '../data/mock';

const Programs = () => {
  const [activeTab, setActiveTab] = useState('retreats');

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="py-20" style={{ background: 'var(--bg-section)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-1 mb-4">Wellness Retreat Programs</h2>
          <p className="body-large max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Choose from our signature retreat experiences, each designed to provide comprehensive healing 
            in a luxury oceanview setting with personalized treatment protocols.
          </p>
        </div>

        {/* Program Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('retreats')}
            className={`btn-tag ${activeTab === 'retreats' ? 'active' : ''}`}
          >
            Signature Retreats
          </button>
          <button
            onClick={() => setActiveTab('medical')}
            className={`btn-tag ${activeTab === 'medical' ? 'active' : ''}`}
          >
            Medical Programs
          </button>
          <button
            onClick={() => setActiveTab('beauty')}
            className={`btn-tag ${activeTab === 'beauty' ? 'active' : ''}`}
          >
            Women's Beauty
          </button>
          <button
            onClick={() => setActiveTab('couples')}
            className={`btn-tag ${activeTab === 'couples' ? 'active' : ''}`}
          >
            Couples Programs
          </button>
        </div>

        {/* Signature Retreat Programs */}
        {activeTab === 'retreats' && (
          <div className="voice-grid">
            {mockData.retreatPrograms.map((program) => (
              <div 
                key={program.id} 
                className={`voice-card ${program.popular ? 'accent-purple' : 'accent-blue'} relative`}
              >
                {program.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="btn-primary text-xs px-3 py-1">
                      <Crown size={12} className="mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="voice-card-title">{program.name}</h3>
                    <p className="caption mb-2">{program.type}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} style={{ color: 'var(--text-muted)' }} />
                    <span className="caption">{program.duration}</span>
                  </div>
                </div>

                <p className="voice-card-description">{program.description}</p>

                {/* Includes List */}
                <div className="mb-6">
                  <h4 className="heading-3 mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {program.includes.slice(0, 4).map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" 
                             style={{ background: 'var(--text-muted)' }}></div>
                        <span className="body-small">{item}</span>
                      </li>
                    ))}
                    {program.includes.length > 4 && (
                      <li className="body-small" style={{ color: 'var(--text-muted)' }}>
                        + {program.includes.length - 4} more inclusions
                      </li>
                    )}
                  </ul>
                </div>

                {/* Price and CTA */}
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-4">
                    <span className="heading-3" style={{ color: 'var(--text-primary)' }}>
                      {program.price}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <a
                      href="tel:305-916-1248"
                      className="btn-primary flex-1 text-center"
                    >
                      <Phone size={14} className="mr-2" />
                      Call for Details
                    </a>
                    <button 
                      onClick={scrollToContact}
                      className="btn-secondary flex-1"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Medical Condition Programs */}
        {activeTab === 'medical' && (
          <div className="voice-grid">
            {mockData.specializedPrograms[0].programs.map((program, index) => (
              <div key={index} className="voice-card accent-green">
                <div className="flex items-start space-x-3 mb-4">
                  <Heart size={24} style={{ color: 'var(--accent-green-400)' }} />
                  <div>
                    <h3 className="voice-card-title">{program.name}</h3>
                    <p className="voice-card-description">{program.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="heading-3 mb-3">Key Treatments:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.treatments.map((treatment, idx) => (
                      <span key={idx} className="btn-tag text-xs">
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary flex-1 text-center"
                  >
                    <Phone size={14} className="mr-2" />
                    Consult Now
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary flex-1"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Women's Beauty Programs */}
        {activeTab === 'beauty' && (
          <div className="voice-grid">
            {mockData.specializedPrograms[1].programs.map((program, index) => (
              <div key={index} className="voice-card accent-pink">
                <div className="flex items-start space-x-3 mb-4">
                  <Sparkles size={24} style={{ color: 'var(--accent-purple-400)' }} />
                  <div>
                    <h3 className="voice-card-title">{program.name}</h3>
                    <p className="voice-card-description">{program.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="heading-3 mb-3">Beauty Treatments:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.treatments.map((treatment, idx) => (
                      <span key={idx} className="btn-tag text-xs">
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary flex-1 text-center"
                  >
                    <Phone size={14} className="mr-2" />
                    Book Beauty Retreat
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary flex-1"
                  >
                    Get Info
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Couples Programs */}
        {activeTab === 'couples' && (
          <div className="voice-grid">
            {mockData.specializedPrograms[2].programs.map((program, index) => (
              <div key={index} className="voice-card accent-orange">
                <div className="flex items-start space-x-3 mb-4">
                  <Users size={24} style={{ color: 'var(--accent-orange-400)' }} />
                  <div>
                    <h3 className="voice-card-title">{program.name}</h3>
                    <p className="voice-card-description">{program.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="heading-3 mb-3">Couples Experience:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.treatments.map((treatment, idx) => (
                      <span key={idx} className="btn-tag text-xs">
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary flex-1 text-center"
                  >
                    <Phone size={14} className="mr-2" />
                    Book Couples Retreat
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary flex-1"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="voice-card accent-grey-200 max-w-2xl mx-auto">
            <h3 className="voice-card-title mb-4">Ready to Begin Your Wellness Journey?</h3>
            <p className="voice-card-description mb-6">
              Speak directly with Yuliya to design your personalized retreat experience. 
              Free consultation to discuss your health goals and program options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:305-916-1248"
                className="btn-primary px-8 py-3"
              >
                <Phone size={18} className="mr-2" />
                Call 305-916-1248 Now
              </a>
              <button 
                onClick={scrollToContact}
                className="btn-secondary px-6 py-3"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;