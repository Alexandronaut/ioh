import React, { useState } from 'react';
import { Phone, Menu, X, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const toggleLanguage = () => {
    setCurrentLanguage(prev => prev === 'en' ? 'ru' : 'en');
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
              <div className="flex flex-col items-center">
                <h1 className="text-xl font-semibold text-primary" style={{ color: 'var(--text-primary)' }}>
                  Island of Health
                </h1>
                <span className="text-xs mono-text" style={{ color: 'var(--text-muted)' }}>
                  WELLNESS AND DETOX CENTER
                </span>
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
              Home
            </button>
            <button 
              onClick={() => scrollToSection('programs')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              Programs
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              About Yuliya
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              Testimonials
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium hover:text-opacity-70 transition-colors"
              style={{ color: 'var(--text-primary)' }}
            >
              Contact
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
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('programs')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Programs
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  About Yuliya
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Testimonials
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-left py-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Contact
                </button>
                
                {/* Mobile Phone Button */}
                <a
                  href="tel:305-916-1248"
                  className="btn-primary w-full text-center py-3 mt-4"
                >
                  <Phone size={18} className="inline mr-2" />
                  Call Now: 305-916-1248
                </a>
                
                {/* Mobile Address */}
                <div className="flex items-start space-x-2 pt-4 border-t" style={{ borderColor: 'var(--border-light)' }}>
                  <MapPin size={16} className="mt-1" style={{ color: 'var(--text-muted)' }} />
                  <div>
                    <p className="caption">440 S Federal Highway, Unit 201</p>
                    <p className="caption">Deerfield Beach, Florida</p>
                    <p className="caption">Open 7 days: 10 AM to last client</p>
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