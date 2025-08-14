import React, { useState, useEffect } from 'react';
import { Phone, Calendar, MapPin, Award, Waves, Sun } from 'lucide-react';

const Hero = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Translation content
  const translations = {
    en: {
      badge: "Luxury Wellness Retreats in Paradise",
      headline: "Transform Your Health in Paradise",
      subtitle: "Personalized healing programs with oceanview accommodations, gourmet meals, and 5 daily treatments. Experience bio-resonance testing and nutritionist-selected therapies in beautiful Deerfield Beach.",
      callNow: "Call Now: 305-916-1248",
      viewPrograms: "View Retreat Programs",
      consultation: "Speak with Yuliya - Free Consultation",
      oceanview: "Oceanview Accommodations",
      oceanviewDesc: "Luxury beachside lodging with beautiful ocean views for the ultimate retreat experience",
      treatments: "5 Daily Treatments",
      treatmentsDesc: "Personalized therapies selected by our nutritionist after comprehensive bio-resonance testing",
      meals: "Gourmet Wellness Meals",
      mealsDesc: "Homemade lunch and dinner daily, plus oxygen cocktails and green detox drinks",
      location: "Deerfield Beach, Florida • Open 7 Days • 10 AM to Last Client"
    },
    ru: {
      badge: "Роскошные оздоровительные курорты в раю",
      headline: "Преобразите свое здоровье в раю",
      subtitle: "Персонализированные программы исцеления с размещением с видом на океан, изысканными блюдами и 5 ежедневными процедурами. Испытайте биорезонансное тестирование и выбранные диетологом терапии в прекрасном Дирфилд-Бич.",
      callNow: "Звоните сейчас: 305-916-1248",
      viewPrograms: "Посмотреть программы курорта",
      consultation: "Поговорите с Юлией - Бесплатная консультация",
      oceanview: "Размещение с видом на океан",
      oceanviewDesc: "Роскошное размещение на берегу моря с прекрасным видом на океан для идеального отдыха",
      treatments: "5 ежедневных процедур",
      treatmentsDesc: "Персонализированные терапии, выбранные нашим диетологом после комплексного биорезонансного тестирования",
      meals: "Изысканные оздоровительные блюда",
      mealsDesc: "Домашние обеды и ужины ежедневно, плюс кислородные коктейли и детокс напитки",
      location: "Дирфилд Бич, Флорида • Открыто 7 дней • 10:00 до последнего клиента"
    }
  };

  useEffect(() => {
    // Listen for language changes from header
    const handleLanguageChange = () => {
      // This would be implemented with a context or global state in a real app
      // For now, we'll keep it simple
    };
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const t = translations[currentLanguage];

  const scrollToPrograms = () => {
    const element = document.getElementById('programs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="hero-section relative overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(rgba(252, 202, 199, 0.85), rgba(253, 215, 197, 0.75)),
          url('https://images.unsplash.com/photo-1488345979593-09db0f85545f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHNwYXxlbnwwfHx8fDE3NTUxMzIzMDh8MA&ixlib=rb-4.1.0&q=85')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Floating Island Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Waves size={80} style={{ color: 'var(--accent-blue-400)' }} />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <Sun size={60} style={{ color: 'var(--accent-orange-400)' }} />
      </div>

      {/* Tropical Islands Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full opacity-10"
             style={{ background: 'var(--accent-green-200)' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 rounded-full opacity-10"
             style={{ background: 'var(--accent-blue-200)' }}></div>
      </div>

      <div className="hero-content relative z-10">
        {/* Announcement Badge */}
        <div className="hero-announcement">
          <Award size={14} />
          <span>{t.badge}</span>
        </div>

        {/* Main Headline */}
        <h1 className="heading-hero mb-6">
          {t.headline}
        </h1>
        
        {/* Subtitle */}
        <p className="hero-subtitle body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
          {t.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="tel:305-916-1248"
            className="btn-primary text-lg px-8 py-4 w-full sm:w-auto hover-scale"
          >
            <Phone size={18} className="mr-2" />
            {t.callNow}
          </a>
          
          <button 
            onClick={scrollToPrograms}
            className="btn-secondary w-full sm:w-auto px-6 py-4 hover-scale"
          >
            <Calendar size={18} className="mr-2" />
            {t.viewPrograms}
          </button>
        </div>

        {/* Secondary CTA */}
        <button 
          onClick={scrollToContact}
          className="btn-tag mb-12 hover-scale"
        >
          {t.consultation}
        </button>

        {/* Key Features Grid with Images */}
        <div className="ai-grid max-w-6xl mx-auto">
          <div className="voice-card accent-blue hover-lift relative overflow-hidden">
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1468413253725-0d5181091126?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGlzbGFuZHxlbnwwfHx8fDE3NTUxMjMyMTN8MA&ixlib=rb-4.1.0&q=85')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            ></div>
            <div className="relative z-10 text-center">
              <h3 className="voice-card-title">{t.oceanview}</h3>
              <p className="voice-card-description">
                {t.oceanviewDesc}
              </p>
            </div>
          </div>
          
          <div className="voice-card accent-green hover-lift relative overflow-hidden">
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHx3ZWxsbmVzcyUyMHRyZWF0bWVudHxlbnwwfHx8fDE3NTUxMzIzMjR8MA&ixlib=rb-4.1.0&q=85')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            ></div>
            <div className="relative z-10 text-center">
              <h3 className="voice-card-title">{t.treatments}</h3>
              <p className="voice-card-description">
                {t.treatmentsDesc}
              </p>
            </div>
          </div>
          
          <div className="voice-card accent-orange hover-lift relative overflow-hidden">
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1515377905703-c4788e51af15?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHw0fHx3ZWxsbmVzcyUyMHNwYXxlbnwwfHx8fDE3NTUxMzIzMDh8MA&ixlib=rb-4.1.0&q=85')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            ></div>
            <div className="relative z-10 text-center">
              <h3 className="voice-card-title">{t.meals}</h3>
              <p className="voice-card-description">
                {t.mealsDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Location Info */}
        <div className="flex items-center justify-center space-x-2 mt-8 text-center">
          <MapPin size={16} style={{ color: 'var(--text-muted)' }} />
          <span className="caption">
            {t.location}
          </span>
        </div>
      </div>

      {/* Decorative Wave at Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 100" className="w-full h-8 fill-current" style={{ color: 'var(--bg-page)' }}>
          <path d="M0,50 Q300,20 600,50 T1200,50 L1200,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;