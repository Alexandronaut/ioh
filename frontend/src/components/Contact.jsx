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
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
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
      style={{
        padding: '80px 0',
        backgroundColor: '#FFF9F2'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '600', 
            color: '#232323', 
            marginBottom: '20px' 
          }}>
            Contact Island of Health
          </h2>
          <p style={{ 
            fontSize: '1.125rem', 
            color: '#353535', 
            maxWidth: '600px', 
            margin: '0 auto' 
          }}>
            Ready to begin your wellness journey? Contact us today for a free consultation and personalized program recommendation.
          </p>
        </div>

        {/* Two Column Layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '40px',
          '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr'
          }
        }}>
          
          {/* Left Column - Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* Call Yuliya Card */}
            <div style={{
              backgroundColor: '#F9E8FA',
              padding: '30px',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <h3 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '500', 
                color: '#232323', 
                marginBottom: '20px' 
              }}>
                Speak with Yuliya Today
              </h3>
              <a
                href="tel:305-916-1248"
                style={{
                  display: 'block',
                  backgroundColor: '#232323',
                  color: 'white',
                  padding: '15px 30px',
                  borderRadius: '25px',
                  textDecoration: 'none',
                  fontSize: '1.25rem',
                  fontWeight: '500',
                  marginBottom: '10px'
                }}
              >
                📞 305-916-1248
              </a>
              <p style={{ fontSize: '0.875rem', color: '#666' }}>
                Click to call now for immediate assistance
              </p>
            </div>

            {/* Location Card */}
            <div style={{
              backgroundColor: '#E4EDF8',
              padding: '30px',
              borderRadius: '12px'
            }}>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '500', 
                color: '#232323', 
                marginBottom: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                📍 Visit Our Center
              </h3>
              <p style={{ color: '#353535', marginBottom: '5px' }}>
                440 S Federal Highway, Unit 201
              </p>
              <p style={{ color: '#353535', marginBottom: '20px' }}>
                Deerfield Beach, Florida
              </p>
              
              <h4 style={{ 
                fontSize: '1.125rem', 
                fontWeight: '500', 
                color: '#232323', 
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                🕐 Hours
              </h4>
              <p style={{ color: '#353535', marginBottom: '20px' }}>
                Open 7 days: 10 AM to last client
              </p>
              
              <a
                href="https://maps.google.com?q=440+S+Federal+Highway+Unit+201+Deerfield+Beach+FL"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(255, 255, 255, 0.5)',
                  color: '#232323',
                  padding: '10px 20px',
                  borderRadius: '20px',
                  textDecoration: 'none',
                  fontSize: '0.875rem'
                }}
              >
                🗺️ Get Directions
              </a>
            </div>

            {/* Transportation Card */}
            <div style={{
              backgroundColor: '#b8d1ba',
              padding: '30px',
              borderRadius: '12px'
            }}>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '500', 
                color: '#232323', 
                marginBottom: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                🚗 Transportation & Accommodations
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <p style={{ fontSize: '0.875rem', color: '#353535' }}>
                  • Airport transportation included with retreat packages
                </p>
                <p style={{ fontSize: '0.875rem', color: '#353535' }}>
                  • Oceanview accommodations near hotel and beach
                </p>
                <p style={{ fontSize: '0.875rem', color: '#353535' }}>
                  • Private transportation available for additional cost
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ 
              fontSize: '1.5rem', 
              fontWeight: '500', 
              color: '#232323', 
              marginBottom: '25px' 
            }}>
              Request Your Free Consultation
            </h3>
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.875rem', fontWeight: '500' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #999',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.875rem', fontWeight: '500' }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '12px',
                        border: '1px solid #999',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                      placeholder="(305) 000-0000"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.875rem', fontWeight: '500' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #999',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    placeholder="your@email.com"
                  />
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.875rem', fontWeight: '500' }}>
                    Program Interest
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #999',
                      borderRadius: '8px',
                      fontSize: '1rem'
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

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.875rem', fontWeight: '500' }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #999',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                    placeholder="Tell us about your health goals and any specific conditions or concerns..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: '#232323',
                    color: 'white',
                    padding: '15px',
                    border: 'none',
                    borderRadius: '25px',
                    fontSize: '1rem',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  📤 Send Consultation Request
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{
                  backgroundColor: '#b8d1ba',
                  padding: '30px',
                  borderRadius: '12px',
                  maxWidth: '400px',
                  margin: '0 auto'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '15px' }}>✅</div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: '500', marginBottom: '10px' }}>
                    Thank You!
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: '#353535' }}>
                    Your consultation request has been sent. Yuliya will contact you within 24 hours to discuss your wellness goals.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Responsive */}
      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: '1fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="gridTemplateColumns: '1fr 1fr'"][style*="gap: '15px'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;