import React from 'react';
import { Star, Quote, MapPin, Phone } from 'lucide-react';
import mockData from '../data/mock';

const Testimonials = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: rating }, (_, index) => (
      <Star key={index} size={16} className="fill-current" style={{ color: '#FFD700' }} />
    ));
  };

  return (
    <section id="testimonials" className="py-20" style={{ background: 'var(--bg-section)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-1 mb-4">Client Success Stories</h2>
          <p className="body-large max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Real transformations from clients who have experienced our personalized wellness retreats. 
            Their healing journeys inspire us every day.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="voice-grid mb-16">
          {mockData.testimonials.map((testimonial) => (
            <div key={testimonial.id} className="voice-card accent-blue">
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h4 className="voice-card-title text-lg">{testimonial.name}</h4>
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin size={14} style={{ color: 'var(--text-muted)' }} />
                    <span className="caption">{testimonial.location}</span>
                  </div>
                  <div className="flex items-center space-x-1 mb-2">
                    {renderStars(testimonial.rating)}
                  </div>
                  <span className="btn-tag text-xs">{testimonial.program}</span>
                </div>
              </div>

              <div className="relative">
                <Quote size={24} className="absolute -top-2 -left-1 opacity-20" style={{ color: 'var(--accent-blue-400)' }} />
                <blockquote className="voice-card-description italic pl-6">
                  "{testimonial.quote}"
                </blockquote>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Success Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="voice-card accent-green text-center">
            <h3 className="heading-1" style={{ color: 'var(--accent-green-400)' }}>95%</h3>
            <h4 className="voice-card-title">Client Satisfaction</h4>
            <p className="voice-card-description">
              Clients report significant improvement in their health and wellbeing
            </p>
          </div>
          
          <div className="voice-card accent-purple text-center">
            <h3 className="heading-1" style={{ color: 'var(--accent-purple-400)' }}>3+ Years</h3>
            <h4 className="voice-card-title">Average Client Relationship</h4>
            <p className="voice-card-description">
              Many clients return annually for maintenance and optimization
            </p>
          </div>
          
          <div className="voice-card accent-orange text-center">
            <h3 className="heading-1" style={{ color: 'var(--accent-orange-400)' }}>24/7</h3>
            <h4 className="voice-card-title">Support Available</h4>
            <p className="voice-card-description">
              Continuous guidance throughout your wellness journey
            </p>
          </div>
        </div>

        {/* Featured Client Story */}
        <div className="voice-card accent-grey-200 max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="voice-card-title mb-2">Why Clients Choose Island of Health</h3>
            <p className="caption">What makes our wellness retreats different</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-blue-400)' }}></div>
                <div>
                  <h5 className="body-medium font-medium mb-1">Personalized Bio-Resonance Testing</h5>
                  <p className="body-small">Each treatment plan is customized based on your unique health profile</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-green-400)' }}></div>
                <div>
                  <h5 className="body-medium font-medium mb-1">Oceanview Luxury Accommodations</h5>
                  <p className="body-small">Healing environment with beautiful beach access and comfortable lodging</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-purple-400)' }}></div>
                <div>
                  <h5 className="body-medium font-medium mb-1">Expert Nutritionist Selection</h5>
                  <p className="body-small">Yuliya personally selects your treatments based on extensive experience</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-orange-400)' }}></div>
                <div>
                  <h5 className="body-medium font-medium mb-1">Comprehensive Retreat Experience</h5>
                  <p className="body-small">All-inclusive packages with treatments, meals, and transportation</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-pink-200)' }}></div>
                <div>
                  <h5 className="body-medium font-medium mb-1">Ongoing Support & Follow-up</h5>
                  <p className="body-small">Continued guidance and wellness planning beyond your retreat</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--text-muted)' }}></div>
                <div>
                  <h5 className="body-medium font-medium mb-1">Proven Track Record</h5>
                  <p className="body-small">Years of successful transformations and client wellness achievements</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="voice-card accent-blue max-w-2xl mx-auto">
            <h3 className="voice-card-title mb-4">Ready to Start Your Transformation?</h3>
            <p className="voice-card-description mb-6">
              Join hundreds of satisfied clients who have transformed their health and happiness 
              through our personalized wellness retreats. Your journey begins with one call.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:305-916-1248"
                className="btn-primary px-8 py-3"
              >
                <Phone size={18} className="mr-2" />
                Call 305-916-1248
              </a>
              <button 
                onClick={scrollToContact}
                className="btn-secondary px-6 py-3"
              >
                Start Your Journey
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;