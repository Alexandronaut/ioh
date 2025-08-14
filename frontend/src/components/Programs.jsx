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
          linear-gradient(rgba(255, 244, 232, 0.9), rgba(255, 244, 232, 0.8)),
          url('https://images.unsplash.com/photo-1551918120-9739cb430c6d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnR8ZW58MHx8fHwxNzU1MTMyMzE5fDA&ixlib=rb-4.1.0&q=85')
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
            <Star size={32} style={{ color: 'var(--accent-purple-400)' }} />
            <h2 className="heading-1">{t('programsTitle')}</h2>
            <Star size={32} style={{ color: 'var(--accent-purple-400)' }} />
          </div>
          <p className="body-large max-w-4xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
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
            onClick={() => setActiveTab('beauty')}
            className={`btn-tag ${activeTab === 'beauty' ? 'active' : ''} hover-scale`}
          >
            {t('womensBeauty')}
          </button>
          <button
            onClick={() => setActiveTab('couples')}
            className={`btn-tag ${activeTab === 'couples' ? 'active' : ''} hover-scale`}
          >
            {t('couplesPrograms')}
          </button>
        </div>

        {/* Signature Retreat Programs */}
        {activeTab === 'retreats' && (
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mockData.retreatPrograms.map((program) => (
              <div 
                key={program.id} 
                className={`voice-card ${program.popular ? 'accent-purple' : 'accent-blue'} relative hover-lift flex flex-col h-full`}
                style={{
                  minHeight: '600px',
                  backgroundImage: program.popular 
                    ? `linear-gradient(rgba(249, 232, 250, 0.95), rgba(249, 232, 250, 0.9)), url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjByZXNvcnR8ZW58MHx8fHwxNzU1MTMyMzE5fDA&ixlib=rb-4.1.0&q=85')`
                    : `linear-gradient(rgba(228, 237, 248, 0.95), rgba(228, 237, 248, 0.9)), url('https://images.unsplash.com/photo-1549294413-26f195200c16?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjByZXNvcnR8ZW58MHx8fHwxNzU1MTMyMzE5fDA&ixlib=rb-4.1.0&q=85')`,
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
                    <p className="caption mb-2">{program.type}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} style={{ color: 'var(--text-muted)' }} />
                    <span className="caption">{program.duration}</span>
                  </div>
                </div>

                <p className="voice-card-description mb-6">{program.description}</p>

                {/* Includes List */}
                <div className="mb-6 flex-grow">
                  <h4 className="heading-3 mb-3">{t('whatsIncluded')}</h4>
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

                {/* Price and CTA - Fixed at bottom */}
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-4">
                    <span className="heading-3" style={{ color: 'var(--text-primary)' }}>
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
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mockData.specializedPrograms[0].programs.map((program, index) => (
              <div 
                key={index} 
                className="voice-card accent-green hover-lift flex flex-col h-full"
                style={{
                  minHeight: '500px',
                  backgroundImage: `
                    linear-gradient(rgba(184, 209, 186, 0.95), rgba(184, 209, 186, 0.9)),
                    url('https://images.pexels.com/photos/33405520/pexels-photo-33405520.jpeg')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <Heart size={24} style={{ color: 'var(--accent-green-400)' }} />
                  <div className="flex-1">
                    <h3 className="voice-card-title">{program.name}</h3>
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

        {/* Women's Beauty Programs */}
        {activeTab === 'beauty' && (
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mockData.specializedPrograms[1].programs.map((program, index) => (
              <div 
                key={index} 
                className="voice-card accent-pink hover-lift flex flex-col h-full"
                style={{
                  minHeight: '500px',
                  backgroundImage: `
                    linear-gradient(rgba(252, 201, 199, 0.95), rgba(252, 201, 199, 0.9)),
                    url('https://images.pexels.com/photos/6620882/pexels-photo-6620882.jpeg')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <Sparkles size={24} style={{ color: 'var(--accent-purple-400)' }} />
                  <div className="flex-1">
                    <h3 className="voice-card-title">{program.name}</h3>
                    <p className="voice-card-description">{program.description}</p>
                  </div>
                </div>

                <div className="mb-6 flex-grow">
                  <h4 className="heading-3 mb-3">Beauty Treatments:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.treatments.map((treatment, idx) => (
                      <span key={idx} className="btn-tag text-xs">
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-auto">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary text-center hover-scale"
                  >
                    <Phone size={14} className="mr-2" />
                    {t('bookBeautyRetreat')}
                  </a>
                  <button 
                    onClick={scrollToContact}
                    className="btn-secondary hover-scale"
                  >
                    {t('getInfo')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Couples Programs */}
        {activeTab === 'couples' && (
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mockData.specializedPrograms[2].programs.map((program, index) => (
              <div 
                key={index} 
                className="voice-card accent-orange hover-lift flex flex-col h-full"
                style={{
                  minHeight: '500px',
                  backgroundImage: `
                    linear-gradient(rgba(254, 239, 220, 0.95), rgba(254, 239, 220, 0.9)),
                    url('https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjByZXNvcnR8ZW58MHx8fHwxNzU1MTMyMzE5fDA&ixlib=rb-4.1.0&q=85')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <Users size={24} style={{ color: 'var(--accent-orange-400)' }} />
                  <div className="flex-1">
                    <h3 className="voice-card-title">{program.name}</h3>
                    <p className="voice-card-description">{program.description}</p>
                  </div>
                </div>

                <div className="mb-6 flex-grow">
                  <h4 className="heading-3 mb-3">Couples Experience:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.treatments.map((treatment, idx) => (
                      <span key={idx} className="btn-tag text-xs">
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-auto">
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary text-center hover-scale"
                  >
                    <Phone size={14} className="mr-2" />
                    {t('bookCouplesRetreat')}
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

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div 
            className="voice-card accent-grey-200 max-w-3xl mx-auto hover-lift"
            style={{
              backgroundImage: `
                linear-gradient(rgba(233, 225, 225, 0.95), rgba(233, 225, 225, 0.9)),
                url('https://images.unsplash.com/photo-1672841828271-54340a6fbcd3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHx0cm9waWNhbCUyMGlzbGFuZHxlbnwwfHx8fDE3NTUxMjMyMTN8MA&ixlib=rb-4.1.0&q=85')
              `,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <h3 className="voice-card-title mb-4">{t('readyToBegin')}</h3>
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