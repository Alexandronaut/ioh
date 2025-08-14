import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Car, 
  Send, 
  Heart,
  Calendar,
  MessageCircle,
  User,
  MessageSquare
} from 'lucide-react';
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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      program: '',
      message: ''
    });
  };

  const programOptions = [
    '7 Nights Wellness Retreat',
    '9 Nights Wellness Retreat', 
    '14 Nights Wellness Retreat',
    'Arthritis Program',
    'Psoriasis/Eczema Program',
    'Weight Loss Program',
    'Fatty Liver Program',
    'Diabetes Program',
    'Anxiety/Panic Program',
    'Individual Treatment Consultation',
    'Bio-Resonance Testing',
    'Other'
  ];

  return (
    <section 
      id="contact" 
      className="py-20 relative"
      style={{
        background: `
          linear-gradient(rgba(236, 254, 255, 0.95), rgba(240, 253, 250, 0.9)),
          url('${mockData.heroImages.luxury}')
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
            <MessageCircle size={32} className="text-teal-500" />
            <h2 className="heading-1 gradient-text">{t('contactTitle')}</h2>
            <MessageCircle size={32} className="text-teal-500" />
          </div>
          <p className="body-large max-w-3xl mx-auto text-gray-600">
            {t('contactSubtitle')}
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Contact Information - Left Side */}
            <div className="lg:col-span-5 space-y-6">
              {/* Get in Touch Card */}
              <div className="voice-card accent-teal hover-lift">
                <div className="flex items-center space-x-3 mb-6">
                  <Phone size={24} className="text-teal-500" />
                  <h3 className="voice-card-title">{t('getInTouch')}</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone size={20} className="text-emerald-500" />
                    <div>
                      <p className="font-medium text-gray-800">📞 Call or Text</p>
                      <a 
                        href="tel:305-916-1248" 
                        className="text-teal-600 hover:text-teal-800 font-semibold text-lg"
                      >
                        305-916-1248
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail size={20} className="text-cyan-500" />
                    <div>
                      <p className="font-medium text-gray-800">📧 Email Us</p>
                      <a 
                        href="mailto:info@islandofhealth.com" 
                        className="text-teal-600 hover:text-teal-800"
                      >
                        info@islandofhealth.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visit Us Card */}
              <div className="voice-card accent-emerald hover-lift">
                <div className="flex items-center space-x-3 mb-6">
                  <MapPin size={24} className="text-emerald-500" />
                  <h3 className="voice-card-title">{t('visitUs')}</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin size={20} className="text-emerald-500 mt-1" />
                    <div>
                      <p className="font-medium text-gray-800">🏢 Address</p>
                      <p className="text-gray-600">
                        {mockData.company.address}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Clock size={20} className="text-emerald-500" />
                    <div>
                      <p className="font-medium text-gray-800">🕒 {t('ourHours')}</p>
                      <p className="text-gray-600">{mockData.company.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* How to Reach Us Card */}
              <div className="voice-card accent-cyan hover-lift">
                <div className="flex items-center space-x-3 mb-6">
                  <Car size={24} className="text-cyan-500" />
                  <h3 className="voice-card-title">{t('howToReach')}</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Car size={20} className="text-cyan-500 mt-1" />
                    <div>
                      <p className="font-medium text-gray-800">🚗 By Car</p>
                      <p className="text-sm text-gray-600">
                        Located on Federal Highway (US-1), easy access from I-95. 
                        Free parking available.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Calendar size={20} className="text-cyan-500 mt-1" />
                    <div>
                      <p className="font-medium text-gray-800">✈️ Airport Transfer</p>
                      <p className="text-sm text-gray-600">
                        Complimentary airport pickup for retreat clients from 
                        Fort Lauderdale (FLL) and Miami (MIA).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form - Right Side */}
            <div className="lg:col-span-7">
              <div className="voice-card accent-teal hover-lift h-full">
                <div className="flex items-center space-x-3 mb-6">
                  <Send size={24} className="text-teal-500" />
                  <h3 className="voice-card-title">{t('sendMessage')}</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <User size={16} className="inline mr-2" />
                        {t('yourName')} *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                        placeholder="Your full name"
                        style={{
                          background: 'rgba(255, 255, 255, 0.9)',
                          backdropFilter: 'blur(10px)'
                        }}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Mail size={16} className="inline mr-2" />
                        {t('yourEmail')} *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                        placeholder="your@email.com"
                        style={{
                          background: 'rgba(255, 255, 255, 0.9)',
                          backdropFilter: 'blur(10px)'
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Phone size={16} className="inline mr-2" />
                        {t('yourPhone')}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                        placeholder="(555) 123-4567"
                        style={{
                          background: 'rgba(255, 255, 255, 0.9)',
                          backdropFilter: 'blur(10px)'
                        }}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Heart size={16} className="inline mr-2" />
                        {t('selectProgram')}
                      </label>
                      <select
                        name="program"
                        value={formData.program}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                        style={{
                          background: 'rgba(255, 255, 255, 0.9)',
                          backdropFilter: 'blur(10px)'
                        }}
                      >
                        <option value="">Select a program...</option>
                        {programOptions.map((program, index) => (
                          <option key={index} value={program}>
                            {program}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MessageSquare size={16} className="inline mr-2" />
                      {t('yourMessage')} *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors resize-vertical"
                      placeholder="Tell us about your wellness goals, health concerns, or any questions you have about our programs..."
                      style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(10px)'
                      }}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      className="btn-primary px-8 py-3 hover-scale flex-1"
                    >
                      <Send size={18} className="mr-2" />
                      {t('send')}
                    </button>
                    
                    <a
                      href="tel:305-916-1248"
                      className="btn-secondary px-6 py-3 hover-scale text-center"
                    >
                      <Phone size={18} className="mr-2" />
                      Call Instead
                    </a>
                  </div>

                  <div className="text-center pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      💚 We typically respond within 2 hours during business hours
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;