import React, { useState } from 'react';
import { Phone, Menu, X, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
  const { currentLanguage, toggleLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
                {/* Island Logo SVG - Fixed */}
                <div className="w-10 h-10 flex-shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Mountains representing island */}
                    <path 
                      d="M15 70 Q25 50 35 60 Q45 45 55 52 Q65 40 75 50 Q80 55 85 60 L85 75 L15 75 Z" 
                      fill="#228B22" 
                      stroke="#1F5F1F" 
                      strokeWidth="1"
                    />
                    {/* Water waves */}
                    <path 
                      d="M10 80 Q20 75 30 80 Q40 75 50 80 Q60 75 70 80 Q80 75 90 80" 
                      stroke="#4682B4" 
                      strokeWidth="2" 
                      fill="none"
                    />
                    <path 
                      d="M10 85 Q20 80 30 85 Q40 80 50 85 Q60 80 70 85 Q80 80 90 85" 
                      stroke="#4682B4" 
                      strokeWidth="2" 
                      fill="none"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <h1 className="text-lg md:text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Island of Health
                  </h1>
                  <span className="text-xs mono-text hidden sm:block" style={{ color: 'var(--text-muted)' }}>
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
              {t('home')}
            </button>
            <button 
              onClick={() => scrollToSection('programs')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('programs')}
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('about')}
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('testimonials')}
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('contact')}
            </button>
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="btn-tag text-xs hover-scale"
            >
              {currentLanguage === 'en' ? 'RU' : 'EN'}
            </button>

            {/* Phone Number - Desktop */}
            <a
              href="tel:305-916-1248"
              className="hidden lg:flex btn-primary items-center space-x-2 hover-scale"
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
                  {t('home')}
                </button>
                <button 
                  onClick={() => scrollToSection('programs')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('programs')}
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('about')}
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('testimonials')}
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('contact')}
                </button>
                
                {/* Mobile Phone Button */}
                <a
                  href="tel:305-916-1248"
                  className="btn-primary w-full text-center py-3 mt-4 hover-scale"
                >
                  <Phone size={18} className="inline mr-2" />
                  {t('callNowBtn')}
                </a>
                
                {/* Mobile Address */}
                <div className="flex items-start space-x-2 pt-4 border-t" style={{ borderColor: 'var(--border-light)' }}>
                  <MapPin size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <p className="caption">{t('address')}</p>
                    <p className="caption">{t('city')}</p>
                    <p className="caption">{t('hoursText')}</p>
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