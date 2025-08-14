import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Check, Car } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock';

const Contact = () => {
  const { t } = useLanguage();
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
    <section 
      id="contact" 
      className="py-20 relative"
      style={{
        background: `
          linear-gradient(rgba(255, 249, 242, 0.95), rgba(255, 249, 242, 0.9)),
          url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCAAuAEADASIAAhEBAxEB/8QAGwAAAgIDAQAAAAAAAAAAAAAAAAcDBQEGCAL/xAAtEAABAwMCBQMEAwEAAAAAAAABAgMEAAUGEQcSITFBURMiYTKBkaEUI3KxwdH/xAAZAQADAQEBAAAAAAAAAAAAAAAEBQYDAgH/xAApEQABAwMDAwMFAQAAAAAAAAABAgMEAAUREiEGMUETFFFhI4GRobHR/9oADAMBAAIRAxEAPwDqKiiivWPjyL7sn0x3lJWoJSCSSdKWTQC6o5ZWtL4JUBVl0S0KYfKJFzU6tJCWJKWGsB9Q3L4TuLbKQRvVGKEtvNLSTKhOhv8AfxQMqG3qpOmyLwVG6Mh1c5e5eO22+WYbrcdTTaG3fSPdIKUhSVaDo4HurzvL9f5LjKnkXYpjvKIhS0x2Q9uJypZUolZWTa5Dqu8d0/p+xR4oJ8W2wW1qEqElRDe/GjjG4W5sVe8TbNJaYZ0RjMGHeLvdC3nnLzdFpqFPqCGEKdxdGXUWOg5HvrdpU2lNWk9KZNMrM1KnqbdXNPe2keFKz0S02/J4xvb/APj3xZqRGvEg4yNv7G+p2aeZLxnLWZs7dLdHZtV0hXKCdBJ9Yqy8c3I9WjI8kT4FtuNwVyJNuU5WkdOo/k1Uet/H1tbfC5S1dCSKC55YY7ULbS5OfyxE0Mw5BLWbE/fYGvxPDFFUj7n9Ue2dJ5h71uPZurflCpKVKqTyPH5ORMJJOTLj3OClCi3OjMzHlG9w+U3EoX3QTz9x18Oq0Cp4vOkJlPkNSNklKgUp7qvJTJJQCOYcj26KKKKYbYQGY0jLBWJEILpWrWR8vFWqaJHJFhVKBJLRWOoV5S3cBNvGHgqrfJgzYJOhJPy3fNUlZNFFJllhKf7qVKcPJL1X/0i26K8bm9tJvB9wAAzUo9KlZSgGm24k7TP2Sk//9k=')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Phone size={32} style={{ color: 'var(--accent-blue-400)' }} />
              <h2 className="heading-1">{t('contactTitle')}</h2>
              <Phone size={32} style={{ color: 'var(--accent-blue-400)' }} />
            </div>
            <p className="body-large max-w-3xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              {t('contactSubtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              {/* Primary Contact */}
              <div className="voice-card accent-purple hover-lift">
                <div className="text-center">
                  <h3 className="voice-card-title mb-4">{t('speakWithYuliyaToday')}</h3>
                  <a
                    href="tel:305-916-1248"
                    className="btn-primary text-xl px-8 py-4 mb-4 w-full hover-scale"
                  >
                    <Phone size={24} className="mr-3" />
                    {mockData.company.phone}
                  </a>
                  <p className="caption">{t('clickToCall')}</p>
                </div>
              </div>

              {/* Location & Hours */}
              <div className="voice-card accent-blue hover-lift">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin size={24} className="flex-shrink-0 mt-1" style={{ color: 'var(--accent-blue-400)' }} />
                    <div className="flex-1">
                      <h3 className="voice-card-title mb-2">{t('visitOurCenter')}</h3>
                      <p className="voice-card-description">{t('address')}</p>
                      <p className="voice-card-description">{t('city')}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Clock size={24} className="flex-shrink-0 mt-1" style={{ color: 'var(--accent-blue-400)' }} />
                    <div className="flex-1">
                      <h3 className="voice-card-title mb-2">{t('hours')}</h3>
                      <p className="voice-card-description">{t('hoursText')}</p>
                    </div>
                  </div>

                  {/* Google Maps Link */}
                  <div className="pt-4">
                    <a
                      href="https://maps.google.com?q=440+S+Federal+Highway+Unit+201+Deerfield+Beach+FL"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full text-center hover-scale"
                    >
                      <MapPin size={16} className="mr-2" />
                      {t('getDirections')}
                    </a>
                  </div>
                </div>
              </div>

              {/* Transportation Info - FIXED LAYOUT */}
              <div className="voice-card accent-green hover-lift">
                <div className="flex items-start space-x-3 mb-4">
                  <Car size={24} className="flex-shrink-0 mt-1" style={{ color: 'var(--accent-green-400)' }} />
                  <h3 className="voice-card-title flex-1">{t('transportationAccommodations')}</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: 'var(--accent-green-400)' }}></div>
                    <p className="body-small flex-1">Airport transportation included with retreat packages</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: 'var(--accent-green-400)' }}></div>
                    <p className="body-small flex-1">Oceanview accommodations near hotel and beach</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: 'var(--accent-green-400)' }}></div>
                    <p className="body-small flex-1">Private transportation available for additional cost</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="voice-card hover-lift">
              <h3 className="voice-card-title mb-6">{t('requestConsultation')}</h3>
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                        {t('fullName')} *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-50"
                        style={{ 
                          borderColor: 'var(--border-input)',
                          background: 'var(--bg-card)',
                          focusRingColor: 'var(--accent-blue-400)'
                        }}
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div>
                      <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                        {t('phoneNumber')} *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-50"
                        style={{ 
                          borderColor: 'var(--border-input)',
                          background: 'var(--bg-card)',
                          focusRingColor: 'var(--accent-blue-400)'
                        }}
                        placeholder="(305) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                      {t('emailAddress')} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={{ 
                        borderColor: 'var(--border-input)',
                        background: 'var(--bg-card)',
                        focusRingColor: 'var(--accent-blue-400)'
                      }}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="body-small font-medium mb-2 block" style={{ color: 'var(--text-primary)' }}>
                      {t('programInterest')}
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={{ 
                        borderColor: 'var(--border-input)',
                        background: 'var(--bg-card)',
                        focusRingColor: 'var(--accent-blue-400)'
                      }}
                    >
                      <option value="">{t('selectProgram')}</option>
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
                      {t('message')}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 rounded-lg border transition-colors resize-none focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={{ 
                        borderColor: 'var(--border-input)',
                        background: 'var(--bg-card)',
                        focusRingColor: 'var(--accent-blue-400)'
                      }}
                      placeholder={t('messagePlaceholder')}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full py-4 text-lg hover-scale"
                  >
                    <Send size={18} className="mr-2" />
                    {t('sendRequest')}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="voice-card accent-green max-w-md mx-auto">
                    <Check size={48} className="mx-auto mb-4" style={{ color: 'var(--accent-green-400)' }} />
                    <h4 className="voice-card-title mb-2">{t('thankYou')}</h4>
                    <p className="voice-card-description">
                      {t('thankYouDesc')}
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