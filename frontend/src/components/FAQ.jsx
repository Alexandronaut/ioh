import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Phone, HelpCircle } from 'lucide-react';
import mockData from '../data/mock';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const additionalFAQs = [
    {
      question: "What's Included in Retreat Packages?",
      answer: "Oceanview accommodations, 5 daily treatments, oxygen cocktails, green cocktails, meditation classes. Meals optional. Call for complete package details."
    },
    {
      question: "Can I Customize My Treatment Program?",
      answer: "Absolutely! Every program is personalized based on bio-resonance testing and nutritionist consultation. Call to discuss your specific health goals."
    },
    {
      question: "What's the Difference Between Program Lengths?",
      answer: "7 nights for introduction, 9 nights for deeper healing, 14 nights for complete transformation. Call to determine the best length for your needs."
    },
    {
      question: "Can Couples Stay Together?",
      answer: "Yes! We offer couples wellness retreats and romantic packages. Shared accommodations available. Call for couples pricing and options."
    },
    {
      question: "What If I Have Specific Medical Conditions?",
      answer: "We specialize in programs for arthritis, osteoporosis, anxiety, weight loss, and more. Call to discuss how we can address your condition."
    },
    {
      question: "Are Treatments Suitable for All Ages?",
      answer: "Our programs are designed for adults of all ages, with treatments modified as needed for safety and effectiveness. Call to discuss age-specific considerations."
    }
  ];

  const allFAQs = [...mockData.faq, ...additionalFAQs];

  return (
    <section className="py-20" style={{ background: 'var(--bg-section)' }}>
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <HelpCircle size={32} style={{ color: 'var(--accent-blue-400)' }} />
              <h2 className="heading-1">Frequently Asked Questions</h2>
            </div>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Everything you need to know about our wellness retreats and treatment programs. 
              Can't find your answer? Call us directly at 305-916-1248.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4 mb-12">
            {allFAQs.map((faq, index) => (
              <div key={index} className="voice-card">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left p-0"
                >
                  <h3 className="voice-card-title pr-4">{faq.question}</h3>
                  {openFAQ === index ? (
                    <ChevronUp size={24} style={{ color: 'var(--text-muted)' }} />
                  ) : (
                    <ChevronDown size={24} style={{ color: 'var(--text-muted)' }} />
                  )}
                </button>
                
                {openFAQ === index && (
                  <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--border-light)' }}>
                    <p className="voice-card-description">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Additional Help Section */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="voice-card accent-blue">
              <h3 className="voice-card-title mb-4">Still Have Questions?</h3>
              <p className="voice-card-description mb-6">
                Speak directly with Yuliya for detailed answers about programs, 
                treatments, and personalized recommendations for your health goals.
              </p>
              <a
                href="tel:305-916-1248"
                className="btn-primary w-full text-center"
              >
                <Phone size={18} className="mr-2" />
                Call 305-916-1248
              </a>
            </div>
            
            <div className="voice-card accent-green">
              <h3 className="voice-card-title mb-4">Ready to Book?</h3>
              <p className="voice-card-description mb-6">
                We recommend booking 2-4 weeks in advance, especially for longer programs 
                and couples retreats. Availability is limited.
              </p>
              <div className="space-y-3">
                <p className="body-small font-medium">What to prepare:</p>
                <ul className="space-y-1">
                  <li className="caption">• Recent blood test (within 3-6 months)</li>
                  <li className="caption">• List of current medications</li>
                  <li className="caption">• Comfortable clothing and gym clothes</li>
                  <li className="caption">• Socks for lymphatic drainage</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;