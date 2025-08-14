import React from 'react';
import { Phone, Calendar, MapPin, Award } from 'lucide-react';

const Hero = () => {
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
    <section id="home" className="hero-section">
      <div className="hero-content">
        {/* Announcement Badge */}
        <div className="hero-announcement">
          <Award size={14} />
          <span>Luxury Wellness Retreats in Paradise</span>
        </div>

        {/* Main Headline */}
        <h1 className="heading-hero">
          Transform Your Health in Paradise
        </h1>
        
        {/* Subtitle */}
        <p className="hero-subtitle body-large" style={{ color: 'var(--text-secondary)' }}>
          Personalized healing programs with oceanview accommodations, gourmet meals, and 5 daily treatments. 
          Experience bio-resonance testing and nutritionist-selected therapies in beautiful Deerfield Beach.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="tel:305-916-1248"
            className="btn-primary text-lg px-8 py-4 w-full sm:w-auto"
          >
            <Phone size={18} className="mr-2" />
            Call Now: 305-916-1248
          </a>
          
          <button 
            onClick={scrollToPrograms}
            className="btn-secondary w-full sm:w-auto px-6 py-4"
          >
            <Calendar size={18} className="mr-2" />
            View Retreat Programs
          </button>
        </div>

        {/* Secondary CTA */}
        <button 
          onClick={scrollToContact}
          className="btn-tag mb-12"
        >
          Speak with Yuliya - Free Consultation
        </button>

        {/* Key Features Grid */}
        <div className="ai-grid max-w-4xl mx-auto">
          <div className="voice-card accent-blue text-center">
            <h3 className="voice-card-title">Oceanview Accommodations</h3>
            <p className="voice-card-description">
              Luxury beachside lodging with beautiful ocean views for the ultimate retreat experience
            </p>
          </div>
          
          <div className="voice-card accent-green text-center">
            <h3 className="voice-card-title">5 Daily Treatments</h3>
            <p className="voice-card-description">
              Personalized therapies selected by our nutritionist after comprehensive bio-resonance testing
            </p>
          </div>
          
          <div className="voice-card accent-orange text-center">
            <h3 className="voice-card-title">Gourmet Wellness Meals</h3>
            <p className="voice-card-description">
              Homemade lunch and dinner daily, plus oxygen cocktails and green detox drinks
            </p>
          </div>
        </div>

        {/* Location Info */}
        <div className="flex items-center justify-center space-x-2 mt-8 text-center">
          <MapPin size={16} style={{ color: 'var(--text-muted)' }} />
          <span className="caption">
            Deerfield Beach, Florida • Open 7 Days • 10 AM to Last Client
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;