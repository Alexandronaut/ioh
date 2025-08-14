import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Check } from 'lucide-react';
import mockData from '../data/mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission - in real app, this would send to backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        program: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="heading-1 mb-4">Contact Island of Health</h2>
            <p className="body-large max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Ready to begin your wellness journey? Contact us today for a free consultation 
              and personalized program recommendation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              {/* Primary Contact */}
              <div className="voice-card accent-purple">
                <div className="text-center">
                  <h3 className="voice-card-title mb-4">Speak with Yuliya Today</h3>
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary text-xl px-8 py-4 mb-4 w-full"
                  >
                    <Phone size={24} className="mr-3" />
                    {mockData.company.phone}
                  </a>
                  <p className="caption">Click to call now for immediate assistance</p>
                </div>
              </div>

              {/* Location & Hours */}
              <div className="voice-card accent-blue">
                <div className="flex items-start space-x-3 mb-4">
                  <MapPin size={24} style={{ color: 'var(--accent-blue-400)' }} />
                  <div>
                    <h3 className="voice-card-title">Visit Our Center</h3>
                    <p className="voice-card-description">{mockData.company.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 mt-4">
                  <Clock size={24} style={{ color: 'var(--accent-blue-400)' }} />
                  <div>
                    <h3 className="voice-card-title">Hours</h3>
                    <p className="voice-card-description">{mockData.company.hours}</p>
                  </div>
                </div>

                {/* Google Maps Link */}
                <div className="mt-4">
                  <a
                    href="https://maps.google.com?q=440+S+Federal+Highway+Unit+201+Deerfield+Beach+FL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full text-center"
                  >
                    <MapPin size={16} className="mr-2" />
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Transportation Info */}
              <div className="voice-card accent-green">
                <h3 className="voice-card-title mb-4">Transportation & Accommodations</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-green-400)' }}></div>
                    <p className="body-small">Airport transportation included with retreat packages</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-green-400)' }}></div>
                    <p className="body-small">Oceanview accommodations near hotel and beach</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent-green-400)' }}></div>
                    <p className="body-small">Private transportation available for additional cost</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="voice-card">
              <h3 className="voice-card-title mb-6">Request Your Free Consultation</h3>
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border transition-colors"
                        style={{ 
                          borderColor: 'var(--border-input)',
                          background: 'var(--bg-card)' 
                        }}
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div>
                      <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border transition-colors"
                        style={{ 
                          borderColor: 'var(--border-input)',
                          background: 'var(--bg-card)' 
                        }}
                        placeholder="(305) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border transition-colors"
                      style={{ 
                        borderColor: 'var(--border-input)',
                        background: 'var(--bg-card)' 
                      }}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                      Program Interest
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border transition-colors"
                      style={{ 
                        borderColor: 'var(--border-input)',
                        background: 'var(--bg-card)' 
                      }}
                    >
                      <option value="">Select a program</option>
                      <option value="7-night">7 Night Wellness Retreat</option>
                      <option value="9-night">9 Night Wellness Retreat</option>
                      <option value="14-night">14 Night Wellness Retreat</option>
                      <option value="couples">Couples Retreat</option>
                      <option value="womens">Women's Beauty Retreat</option>
                      <option value="medical">Medical Condition Program</option>
                      <option value="staycation">2 Night Staycation</option>
                      <option value="individual">Individual Treatments</option>
                    </select>
                  </div>

                  <div>
                    <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 rounded-lg border transition-colors resize-none"
                      style={{ 
                        borderColor: 'var(--border-input)',
                        background: 'var(--bg-card)' 
                      }}
                      placeholder="Tell us about your health goals and any specific conditions or concerns..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full py-4 text-lg"
                  >
                    <Send size={18} className="mr-2" />
                    Send Consultation Request
                  </button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="voice-card accent-green max-w-md mx-auto">
                    <Check size={48} className="mx-auto mb-4" style={{ color: 'var(--accent-green-400)' }} />
                    <h4 className="voice-card-title mb-2">Thank You!</h4>
                    <p className="voice-card-description">
                      Your consultation request has been sent. Yuliya will contact you within 24 hours 
                      to discuss your wellness goals.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;