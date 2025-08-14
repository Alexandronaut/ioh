import React from 'react';
import { Star, Quote, MapPin, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock';

const Testimonials = () => {
  const { t } = useLanguage();

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={16}
        className={index < rating ? "text-yellow-400 fill-current" : "text-gray-300"}
      />
    ));
  };

  return (
    <section 
      id="testimonials" 
      className="py-20 relative"
      style={{
        background: `
          linear-gradient(rgba(240, 253, 250, 0.95), rgba(236, 254, 255, 0.9)),
          url('${mockData.heroImages.main}')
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
            <Quote size={32} className="text-teal-500" />
            <h2 className="heading-1 gradient-text">{t('testimonialsTitle')}</h2>
            <Quote size={32} className="text-teal-500 rotate-180" />
          </div>
          <p className="body-large max-w-3xl mx-auto text-gray-600">
            {t('testimonialsSubtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {mockData.testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="voice-card accent-teal hover-lift relative overflow-hidden"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)),
                  url('${mockData.heroImages.secondary}')
                `,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -right-4 opacity-10">
                <Quote size={80} className="text-teal-500" />
              </div>

              <div className="relative z-10">
                {/* Client Image and Info */}
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-teal-200 shadow-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 text-lg">{testimonial.name}</h4>
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin size={14} className="text-gray-500" />
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} className="text-gray-500" />
                      <p className="text-sm text-teal-600 font-medium">{testimonial.program}</p>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {renderStars(testimonial.rating)}
                  <span className="text-sm text-gray-500 ml-2">({testimonial.rating}/5)</span>
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 leading-relaxed italic">
                  "{testimonial.text}"
                </blockquote>

                {/* Program Badge */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <span className="btn-tag text-xs">
                    ✓ {testimonial.program}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="voice-card accent-emerald max-w-2xl mx-auto hover-lift">
            <h3 className="voice-card-title mb-4 gradient-text">
              Ready to Join Our Success Stories?
            </h3>
            <p className="voice-card-description mb-6">
              Take the first step towards your wellness transformation. Schedule your free consultation with Yuliya today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:305-916-1248"
                className="btn-primary px-6 py-3 hover-scale"
              >
                <Quote size={18} className="mr-2" />
                Start Your Journey
              </a>
              <button 
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-secondary px-6 py-3 hover-scale"
              >
                Get Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;