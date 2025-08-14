import React, { useEffect, useState } from 'react';
import { Phone, Calendar, MapPin, Star, Waves, Palmtree } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock';

const Hero = () => {
  const { t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    mockData.heroImages.main,
    mockData.heroImages.secondary,
    mockData.heroImages.luxury
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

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
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, rgba(16, 82, 96, 0.7) 0%, rgba(34, 139, 141, 0.6) 25%, rgba(52, 168, 136, 0.5) 50%, rgba(77, 175, 124, 0.6) 75%, rgba(16, 82, 96, 0.7) 100%),
          url('${heroImages[currentImageIndex]}')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        transition: 'background-image 1s ease-in-out'
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 opacity-10 animate-pulse">
          <Palmtree size={120} style={{ color: '#4fd1c7' }} />
        </div>
        <div className="absolute bottom-20 right-10 opacity-10 animate-bounce">
          <Waves size={100} style={{ color: '#22d3ee' }} />
        </div>
        <div className="absolute top-1/3 right-1/4 opacity-5">
          <Star size={80} style={{ color: '#a7f3d0' }} />
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-emerald-300 rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container relative z-10 text-center text-white">
        <div className="max-w-5xl mx-auto">
          {/* Location Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8">
            <MapPin size={20} className="text-emerald-300" />
            <span className="text-emerald-100 font-medium tracking-wide">
              {t('luxuryWellness')}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent">
              {t('transformHealth')}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-gray-100 leading-relaxed font-light">
            {t('personalizedHealing')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <a
              href="tel:305-916-1248"
              className="group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-emerald-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <div className="relative flex items-center space-x-3">
                <Phone size={20} />
                <span className="text-lg">{t('callNow')}</span>
              </div>
            </a>
            
            <button 
              onClick={scrollToPrograms}
              className="group relative overflow-hidden bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-full border-2 border-white/30 hover:border-white/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative flex items-center space-x-3">
                <Calendar size={20} />
                <span className="text-lg">{t('viewPrograms')}</span>
              </div>
            </button>
          </div>

          {/* Free Consultation CTA */}
          <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-semibold mb-4 text-emerald-100">
              {t('speakWithYuliya')}
            </h3>
            <button 
              onClick={scrollToContact}
              className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-cyan-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <div className="relative flex items-center space-x-2">
                <Phone size={18} />
                <span>FREE CONSULTATION</span>
              </div>
            </button>
          </div>

          {/* Key Features Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-emerald-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <MapPin size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Oceanview Accommodations</h3>
              <p className="text-gray-200 text-sm">Luxury beachside lodging with beautiful ocean views for ultimate relaxation</p>
            </div>
            
            <div className="bg-gradient-to-br from-teal-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-teal-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Star size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">5 Daily Treatments</h3>
              <p className="text-gray-200 text-sm">Personalized wellness protocols with bio-resonance testing and holistic therapies</p>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Waves size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">Gourmet Wellness Meals</h3>
              <p className="text-gray-200 text-sm">Nutritionist-selected organic meals with oxygen cocktails and detox drinks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentImageIndex 
                ? 'bg-emerald-400 scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;