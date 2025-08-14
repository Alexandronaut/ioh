import React from 'react';
import { Phone, MapPin, Clock, Mail, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock';

const Footer = () => {
  const { t } = useLanguage();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-16" style={{ background: 'var(--text-primary)', color: 'white' }}>
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
            {/* Company Info */}
            <div className="space-y-4">
              <div>
                <h3 className="heading-2 mb-2" style={{ color: 'white' }}>Island of Health</h3>
                <p className="caption opacity-80">{mockData.company.tagline}</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin size={16} className="mt-1 opacity-70 flex-shrink-0" />
                  <div>
                    <p className="body-small">{t('address')}</p>
                    <p className="body-small">{t('city')}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock size={16} className="opacity-70 flex-shrink-0" />
                  <p className="body-small">{t('hoursText')}</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="heading-3" style={{ color: 'white' }}>{t('quickLinks')}</h4>
              <nav className="space-y-2">
                <button 
                  onClick={() => scrollToSection('home')}
                  className="block body-small hover:opacity-70 transition-opacity text-left"
                >
                  {t('home')}
                </button>
                <button 
                  onClick={() => scrollToSection('programs')}
                  className="block body-small hover:opacity-70 transition-opacity text-left"
                >
                  {t('programs')}
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="block body-small hover:opacity-70 transition-opacity text-left"
                >
                  {t('about')}
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="block body-small hover:opacity-70 transition-opacity text-left"
                >
                  {t('testimonials')}
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="block body-small hover:opacity-70 transition-opacity text-left"
                >
                  {t('contact')}
                </button>
              </nav>
            </div>

            {/* Programs */}
            <div className="space-y-4">
              <h4 className="heading-3" style={{ color: 'white' }}>{t('ourPrograms')}</h4>
              <div className="space-y-2">
                <p className="body-small opacity-80">7/9/14 Night Wellness Retreats</p>
                <p className="body-small opacity-80">Medical Condition Programs</p>
                <p className="body-small opacity-80">Women's Beauty Retreats</p>
                <p className="body-small opacity-80">Couples Wellness Programs</p>
                <p className="body-small opacity-80">Individual Treatments</p>
                <p className="body-small opacity-80">Express Detox Packages</p>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="heading-3" style={{ color: 'white' }}>{t('contactUs')}</h4>
              <div className="space-y-3">
                <a
                  href="tel:305-916-1248"
                  className="flex items-center space-x-3 hover:opacity-70 transition-opacity"
                >
                  <Phone size={16} />
                  <span className="body-small">{mockData.company.phone}</span>
                </a>
                
                <div className="flex items-center space-x-3">
                  <Mail size={16} className="opacity-70" />
                  <span className="body-small opacity-80">info@islandofhealth.com</span>
                </div>
              </div>
              
              {/* Languages */}
              <div className="mt-6">
                <p className="caption opacity-60 mb-2">{t('languagesSpoken')}</p>
                <div className="flex space-x-2">
                  <span className="btn-tag text-xs bg-white bg-opacity-10 border-white border-opacity-20 text-white">
                    English
                  </span>
                  <span className="btn-tag text-xs bg-white bg-opacity-10 border-white border-opacity-20 text-white">
                    Русский
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="bg-white bg-opacity-10 rounded-lg p-6 mb-8">
            <div className="text-center">
              <h3 className="heading-2 mb-3" style={{ color: 'white' }}>
                {t('readyToTransform')}
              </h3>
              <p className="body-medium opacity-90 mb-4">
                {t('callForConsultation')}
              </p>
              <a
                href="tel:305-916-1248"
                className="btn-secondary text-center px-8 py-3 hover-scale"
                style={{ 
                  background: 'white', 
                  color: 'var(--text-primary)',
                  border: '1px solid white'
                }}
              >
                <Phone size={18} className="mr-2" />
                {t('callNow')}
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white border-opacity-20">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Heart size={16} className="opacity-70" />
              <p className="caption opacity-70">
                © 2025 Island of Health. {t('dedicatedToWellness')}
              </p>
            </div>
            
            <div className="text-center">
              <p className="caption opacity-60">
                "Heal yourself from inside out" - Yuliya Leshchinskaya
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;