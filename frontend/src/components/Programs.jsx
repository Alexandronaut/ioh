import React, { useState } from 'react';
import { Phone, Clock, Users, Heart, Sparkles, Crown, Star, Activity, Stethoscope, Zap, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock';

const Programs = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('retreats');

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Group individual treatments by category
  const treatmentCategories = mockData.individualTreatments.reduce((acc, treatment) => {
    if (!acc[treatment.category]) {
      acc[treatment.category] = [];
    }
    acc[treatment.category].push(treatment);
    return acc;
  }, {});

  const getCategoryIcon = (category) => {
    const icons = {
      'Diagnostic': Stethoscope,
      'Detox': Leaf, 
      'Massage': Heart,
      'Therapy': Zap,
      'Skin Care': Sparkles,
      'Wellness': Activity,
      'Body Treatment': Users,
      'Anti-Aging': Crown,
      'Consultation': Phone,
      'Body Contouring': Activity,
      'Hand Care': Heart
    };
    return icons[category] || Activity;
  };

  return (
    <section 
      id="programs" 
      className="py-20 relative"
      style={{
        background: `
          linear-gradient(rgba(240, 253, 250, 0.95), rgba(236, 254, 255, 0.9)),
          url('${mockData.heroImages.secondary}')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Star size={32} className="text-teal-500" />
            <h2 className="heading-1 gradient-text">{t('programsTitle')}</h2>
            <Star size={32} className="text-teal-500" />
          </div>
          <p className="body-large max-w-4xl mx-auto text-gray-600">
            {t('programsSubtitle')}
          </p>
        </div>

        {/* Program Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('retreats')}
            className={`btn-tag ${activeTab === 'retreats' ? 'active' : ''} hover-scale`}
          >
            {t('signatureRetreats')}
          </button>
          <button
            onClick={() => setActiveTab('medical')}
            className={`btn-tag ${activeTab === 'medical' ? 'active' : ''} hover-scale`}
          >
            {t('medicalPrograms')}
          </button>
          <button
            onClick={() => setActiveTab('treatments')}
            className={`btn-tag ${activeTab === 'treatments' ? 'active' : ''} hover-scale`}
          >
            {t('individualTreatments')}
          </button>
        </div>

        {/* Signature Retreat Programs */}
        {activeTab === 'retreats' && (
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mockData.retreatPrograms.map((program) => (
              <div 
                key={program.id} 
                className={`voice-card ${program.popular ? 'accent-teal' : 'accent-emerald'} relative hover-lift flex flex-col h-full`}
                style={{
                  minHeight: '600px',
                  backgroundImage: program.popular 
                    ? `linear-gradient(rgba(240, 253, 250, 0.95), rgba(240, 253, 250, 0.9)), url('${mockData.heroImages.main}')`
                    : `linear-gradient(rgba(236, 254, 255, 0.95), rgba(236, 254, 255, 0.9)), url('${mockData.heroImages.luxury}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                {program.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="btn-primary text-xs px-3 py-1">
                      <Crown size={12} className="mr-1" />
                      {t('mostPopular')}
                    </span>
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="voice-card-title">{program.name}</h3>
                    <p className="caption mb-2 text-teal-600">{program.type}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} className="text-gray-500" />
                    <span className="caption text-gray-500">{program.duration}</span>
                  </div>
                </div>

                <p className="voice-card-description mb-6">{program.description}</p>

                {/* Includes List */}
                <div className="mb-6 flex-grow">
                  <h4 className="heading-3 mb-3">{t('whatsIncluded')}</h4>
                  <ul className="space-y-2">
                    {program.includes.slice(0, 4).map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-teal-500"></div>
                        <span className="body-small">{item}</span>
                      </li>
                    ))}
                    {program.includes.length > 4 && (
                      <li className="body-small text-gray-500">
                        + {program.includes.length - 4} more inclusions
                      </li>
                    )}
                  </ul>
                </div>

                {/* Price and CTA - Fixed at bottom */}
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-4">
                    <span className="heading-3 text-teal-700">
                      {program.price}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <a
                      href="tel:305-916-1248"
                      className="btn-primary text-center hover-scale"
                    >
                      <Phone size={14} className="mr-2" />
                      {t('callForDetails')}
                    </a>
                    <button 
                      onClick={scrollToContact}
                      className="btn-secondary hover-scale"
                    >
                      {t('getQuote')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Medical Condition Programs */}
        {activeTab === 'medical' && (
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mockData.specializedPrograms[0].programs.map((program, index) => (
              <div 
                key={index} 
                className="voice-card accent-emerald hover-lift flex flex-col h-full"
                style={{
                  minHeight: '500px',
                  backgroundImage: `
                    linear-gradient(rgba(236, 254, 255, 0.95), rgba(240, 253, 250, 0.9)),
                    url('${program.image}')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <Heart size={24} className="text-emerald-500 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="voice-card-title">{program.name}</h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock size={14} className="text-gray-500" />
                      <span className="caption text-gray-500">{program.duration}</span>
                    </div>
                    <p className="voice-card-description">{program.description}</p>
                  </div>
                </div>

                <div className="mb-6 flex-grow">
                  <h4 className="heading-3 mb-3">Key Treatments:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.treatments.map((treatment, idx) => (
                      <span key={idx} className="btn-tag text-xs">
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-auto">
                  <div className="text-center mb-2">
                    <span className="text-lg font-semibold text-emerald-700">{program.price}</span>
                  </div>
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary text-center hover-scale"
                  >
                    <Phone size={14} className="mr-2" />
                    {t('consultNow')}
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary hover-scale"
                  >
                    {t('learnMore')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Individual Treatments */}
        {activeTab === 'treatments' && (
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="heading-2 gradient-text mb-4">{t('individualTreatmentsTitle')}</h3>
              <p className="body-large text-gray-600 max-w-3xl mx-auto">
                {t('individualTreatmentsSubtitle')}
              </p>
            </div>
            
            {Object.entries(treatmentCategories).map(([category, treatments]) => {
              const IconComponent = getCategoryIcon(category);
              return (
                <div key={category} className="mb-12">
                  <div className="flex items-center space-x-3 mb-6">
                    <IconComponent size={28} className="text-teal-500" />
                    <h4 className="heading-3 text-teal-700">{category}</h4>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {treatments.map((treatment, index) => (
                      <div 
                        key={index}
                        className="voice-card accent-cyan hover-lift"
                        style={{
                          backgroundImage: `
                            linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9))
                          `
                        }}
                      >
                        <div className="flex items-start space-x-3 mb-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <IconComponent size={20} className="text-white" />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-800 mb-1 leading-tight">{treatment.name}</h5>
                            <div className="flex items-center space-x-2 mb-2">
                              <Clock size={12} className="text-gray-400" />
                              <span className="text-xs text-gray-500">{treatment.duration}</span>
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{treatment.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-teal-700">{treatment.price}</span>
                          <a
                            href="tel:305-916-1248"
                            className="text-xs bg-teal-500 hover:bg-teal-600 text-white px-3 py-1 rounded-full transition-colors duration-200"
                          >
                            Call Now
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div 
            className="voice-card accent-teal max-w-3xl mx-auto hover-lift"
            style={{
              backgroundImage: `
                linear-gradient(rgba(240, 253, 250, 0.95), rgba(236, 254, 255, 0.9)),
                url('${mockData.heroImages.secondary}')
              `,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <h3 className="voice-card-title mb-4 gradient-text">{t('readyToBegin')}</h3>
            <p className="voice-card-description mb-6">
              {t('readyToBeginDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:305-916-1248"
                className="btn-primary px-8 py-3 hover-scale"
              >
                <Phone size={18} className="mr-2" />
                {t('callNowBtn')}
              </a>
              <button 
                onClick={scrollToContact}
                className="btn-secondary px-6 py-3 hover-scale"
              >
                {t('scheduleConsultation')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;