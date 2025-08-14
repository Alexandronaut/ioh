import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [translations, setTranslations] = useState({});

  // Translation content
  const languageContent = {
    en: {
      home: "Home",
      programs: "Programs", 
      about: "About Yuliya",
      testimonials: "Testimonials",
      contact: "Contact",
      address: "440 S Federal Highway, Unit 201",
      city: "Deerfield Beach, Florida",
      hours: "Open 7 days: 10 AM to last client",
      callNow: "Call Now: 305-916-1248"
    },
    ru: {
      home: "Главная",
      programs: "Программы",
      about: "О Юлии",
      testimonials: "Отзывы", 
      contact: "Контакт",
      address: "440 S Federal Highway, Unit 201",
      city: "Дирфилд Бич, Флорида",
      hours: "Открыто 7 дней: 10:00 до последнего клиента",
      callNow: "Звоните: 305-916-1248"
    }
  };

  useEffect(() => {
    setTranslations(languageContent[currentLanguage]);
  }, [currentLanguage]);

  const toggleLanguage = () => {
    const newLanguage = currentLanguage === 'en' ? 'ru' : 'en';
    setCurrentLanguage(newLanguage);
    setTranslations(languageContent[newLanguage]);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header-nav">
      <div className="container">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="logo-container">
              <div className="flex items-center space-x-3">
                {/* Island Logo SVG */}
                <div className="w-12 h-12">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Mountains representing island */}
                    <path d="M20 70 Q30 50 40 60 Q50 45 60 52 Q70 40 80 50 L80 75 L20 75 Z" 
                          fill="#228B22" stroke="#1F5F1F" strokeWidth="1"/>
                    {/* Water waves */}
                    <path d="M10 80 Q20 75 30 80 Q40 75 50 80 Q60 75 70 80 Q80 75 90 80" 
                          stroke="#4682B4" strokeWidth="2" fill="none"/>
                    <path d="M10 85 Q20 80 30 85 Q40 80 50 85 Q60 80 70 85 Q80 80 90 85" 
                          stroke="#4682B4" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <h1 className="text-xl font-semibold text-primary" style={{ color: 'var(--text-primary)' }}>
                    Island of Health
                  </h1>
                  <span className="text-xs mono-text" style={{ color: 'var(--text-muted)' }}>
                    WELLNESS AND DETOX CENTER
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {translations.home || 'Home'}
            </button>
            <button 
              onClick={() => scrollToSection('programs')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {translations.programs || 'Programs'}
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {translations.about || 'About Yuliya'}
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {translations.testimonials || 'Testimonials'}
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {translations.contact || 'Contact'}
            </button>
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="btn-tag text-xs"
            >
              {currentLanguage === 'en' ? 'RU' : 'EN'}
            </button>

            {/* Phone Number - Desktop */}
            <a
              href="tel:305-916-1248"
              className="hidden lg:flex btn-primary items-center space-x-2"
            >
              <Phone size={16} />
              <span>305-916-1248</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden btn-nav"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 z-50" style={{ background: 'var(--bg-overlay)' }}>
            <div className="container py-4">
              <nav className="flex flex-col space-y-4">
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {translations.home || 'Home'}
                </button>
                <button 
                  onClick={() => scrollToSection('programs')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {translations.programs || 'Programs'}
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {translations.about || 'About Yuliya'}
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {translations.testimonials || 'Testimonials'}
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {translations.contact || 'Contact'}
                </button>
                
                {/* Mobile Phone Button */}
                <a
                  href="tel:305-916-1248"
                  className="btn-primary w-full text-center py-3 mt-4"
                >
                  <Phone size={18} className="inline mr-2" />
                  {translations.callNow || 'Call Now: 305-916-1248'}
                </a>
                
                {/* Mobile Address */}
                <div className="flex items-start space-x-2 pt-4 border-t" style={{ borderColor: 'var(--border-light)' }}>
                  <MapPin size={16} className="mt-1" style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <p className="caption">{translations.address || '440 S Federal Highway, Unit 201'}</p>
                    <p className="caption">{translations.city || 'Deerfield Beach, Florida'}</p>
                    <p className="caption">{translations.hours || 'Open 7 days: 10 AM to last client'}</p>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;