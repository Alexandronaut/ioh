import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const toggleLanguage = () => {
    setCurrentLanguage(prev => prev === 'en' ? 'ru' : 'en');
  };

  const translations = {
    en: {
      // Header
      home: "Home",
      programs: "Programs",
      about: "About Yuliya",
      testimonials: "Testimonials",
      contact: "Contact",
      callNow: "305-916-1248",
      
      // Hero Section
      badge: "Luxury Wellness Retreats in Paradise",
      headline: "Transform Your Health in Paradise",
      subtitle: "Personalized healing programs with oceanview accommodations, gourmet meals, and 5 daily treatments. Experience bio-resonance testing and nutritionist-selected therapies in beautiful Deerfield Beach.",
      callNowBtn: "Call Now: 305-916-1248",
      viewPrograms: "View Retreat Programs",
      consultation: "Speak with Yuliya - Free Consultation",
      oceanview: "Oceanview Accommodations",
      oceanviewDesc: "Luxury beachside lodging with beautiful ocean views for the ultimate retreat experience",
      treatments: "5 Daily Treatments",
      treatmentsDesc: "Personalized therapies selected by our nutritionist after comprehensive bio-resonance testing",
      meals: "Gourmet Wellness Meals",
      mealsDesc: "Homemade lunch and dinner daily, plus oxygen cocktails and green detox drinks",
      location: "Deerfield Beach, Florida • Open 7 Days • 10 AM to Last Client",
      
      // Programs Section
      programsTitle: "Wellness Retreat Programs",
      programsSubtitle: "Choose from our signature retreat experiences, each designed to provide comprehensive healing in a luxury oceanview setting with personalized treatment protocols.",
      signatureRetreats: "Signature Retreats",
      medicalPrograms: "Medical Programs",
      womensBeauty: "Women's Beauty",
      couplesPrograms: "Couples Programs",
      mostPopular: "Most Popular",
      whatsIncluded: "What's Included:",
      callForDetails: "Call for Details",
      getQuote: "Get Quote",
      consultNow: "Consult Now",
      learnMore: "Learn More",
      bookBeautyRetreat: "Book Beauty Retreat",
      getInfo: "Get Info",
      bookCouplesRetreat: "Book Couples Retreat",
      readyToBegin: "Ready to Begin Your Wellness Journey?",
      readyToBeginDesc: "Speak directly with Yuliya to design your personalized retreat experience. Free consultation to discuss your health goals and program options.",
      scheduleConsultation: "Schedule Consultation",
      
      // About Section
      aboutTitle: "Meet Yuliya Leshchinskaya",
      aboutSubtitle: "Lead Wellness Specialist & Founder of Island of Health",
      personalApproach: "Personal Approach to Wellness",
      healingPhilosophy: "Our Healing Philosophy",
      areasOfExpertise: "Areas of Expertise",
      medicalConditions: "Medical Conditions:",
      wellnessPrograms: "Wellness Programs:",
      readyToDiscuss: "Ready to discuss your personalized wellness plan?",
      speakWithYuliya: "Speak with Yuliya",
      freeConsultation: "Free Consultation",
      clientsTransformed: "Clients Transformed",
      yearsExperience: "Years Experience",
      
      // Testimonials
      testimonialsTitle: "Client Success Stories",
      testimonialsSubtitle: "Real transformations from clients who have experienced our personalized wellness retreats. Their healing journeys inspire us every day.",
      clientSatisfaction: "Client Satisfaction",
      clientSatisfactionDesc: "Clients report significant improvement in their health and wellbeing",
      avgClientRelationship: "Average Client Relationship",
      avgClientRelationshipDesc: "Many clients return annually for maintenance and optimization",
      supportAvailable: "Support Available",
      supportAvailableDesc: "Continuous guidance throughout your wellness journey",
      whyClientsChoose: "Why Clients Choose Island of Health",
      whyClientsChooseDesc: "What makes our wellness retreats different",
      readyToStart: "Ready to Start Your Transformation?",
      readyToStartDesc: "Join hundreds of satisfied clients who have transformed their health and happiness through our personalized wellness retreats. Your journey begins with one call.",
      startYourJourney: "Start Your Journey",
      
      // Contact
      contactTitle: "Contact Island of Health",
      contactSubtitle: "Ready to begin your wellness journey? Contact us today for a free consultation and personalized program recommendation.",
      speakWithYuliyaToday: "Speak with Yuliya Today",
      clickToCall: "Click to call now for immediate assistance",
      visitOurCenter: "Visit Our Center",
      hours: "Hours",
      getDirections: "Get Directions",
      transportationAccommodations: "Transportation & Accommodations",
      requestConsultation: "Request Your Free Consultation",
      fullName: "Full Name",
      phoneNumber: "Phone Number",
      emailAddress: "Email Address",
      programInterest: "Program Interest",
      selectProgram: "Select a program",
      message: "Message",
      messagePlaceholder: "Tell us about your health goals and any specific conditions or concerns...",
      sendRequest: "Send Consultation Request",
      thankYou: "Thank You!",
      thankYouDesc: "Your consultation request has been sent. Yuliya will contact you within 24 hours to discuss your wellness goals.",
      
      // Footer
      quickLinks: "Quick Links",
      ourPrograms: "Our Programs",
      contactUs: "Contact Us",
      languagesSpoken: "Languages Spoken:",
      readyToTransform: "Ready to Transform Your Health?",
      callForConsultation: "Call now for your free consultation and personalized program recommendation",
      dedicatedToWellness: "Dedicated to your wellness journey.",
      address: "440 S Federal Highway, Unit 201",
      city: "Deerfield Beach, Florida",
      hoursText: "Open 7 days: 10 AM to last client",
      
      // FAQ
      faqTitle: "Frequently Asked Questions",
      faqSubtitle: "Everything you need to know about our wellness retreats and treatment programs. Can't find your answer? Call us directly at 305-916-1248.",
      stillHaveQuestions: "Still Have Questions?",
      stillHaveQuestionsDesc: "Speak directly with Yuliya for detailed answers about programs, treatments, and personalized recommendations for your health goals.",
      readyToBook: "Ready to Book?",
      readyToBookDesc: "We recommend booking 2-4 weeks in advance, especially for longer programs and couples retreats. Availability is limited.",
      whatToPrepare: "What to prepare:"
    },
    ru: {
      // Header
      home: "Главная",
      programs: "Программы",
      about: "О Юлии",
      testimonials: "Отзывы",
      contact: "Контакт",
      callNow: "305-916-1248",
      
      // Hero Section
      badge: "Роскошные оздоровительные курорты в раю",
      headline: "Преобразите свое здоровье в раю",
      subtitle: "Персонализированные программы исцеления с размещением с видом на океан, изысканными блюдами и 5 ежедневными процедурами. Испытайте биорезонансное тестирование и выбранные диетологом терапии в прекрасном Дирфилд-Бич.",
      callNowBtn: "Звоните сейчас: 305-916-1248",
      viewPrograms: "Посмотреть программы курорта",
      consultation: "Поговорите с Юлией - Бесплатная консультация",
      oceanview: "Размещение с видом на океан",
      oceanviewDesc: "Роскошное размещение на берегу моря с прекрасным видом на океан для идеального отдыха",
      treatments: "5 ежедневных процедур",
      treatmentsDesc: "Персонализированные терапии, выбранные нашим диетологом после комплексного биорезонансного тестирования",
      meals: "Изысканные оздоровительные блюда",
      mealsDesc: "Домашние обеды и ужины ежедневно, плюс кислородные коктейли и детокс напитки",
      location: "Дирфилд Бич, Флорида • Открыто 7 дней • 10:00 до последнего клиента",
      
      // Programs Section
      programsTitle: "Программы оздоровительного курорта",
      programsSubtitle: "Выберите из наших фирменных программ курорта, каждая из которых разработана для обеспечения комплексного исцеления в роскошной обстановке с видом на океан и персонализированными протоколами лечения.",
      signatureRetreats: "Фирменные курорты",
      medicalPrograms: "Медицинские программы",
      womensBeauty: "Женская красота",
      couplesPrograms: "Программы для пар",
      mostPopular: "Самые популярные",
      whatsIncluded: "Что включено:",
      callForDetails: "Звоните за подробностями",
      getQuote: "Получить предложение",
      consultNow: "Консультация сейчас",
      learnMore: "Узнать больше",
      bookBeautyRetreat: "Забронировать курорт красоты",
      getInfo: "Получить информацию",
      bookCouplesRetreat: "Забронировать курорт для пар",
      readyToBegin: "Готовы начать свое оздоровительное путешествие?",
      readyToBeginDesc: "Поговорите напрямую с Юлией, чтобы разработать свой персонализированный опыт курорта. Бесплатная консультация для обсуждения ваших целей здоровья и вариантов программ.",
      scheduleConsultation: "Запланировать консультацию",
      
      // About Section
      aboutTitle: "Знакомьтесь, Юлия Лещинская",
      aboutSubtitle: "Ведущий специалист по оздоровлению и основатель Island of Health",
      personalApproach: "Личный подход к оздоровлению",
      healingPhilosophy: "Наша философия исцеления",
      areasOfExpertise: "Области экспертизы",
      medicalConditions: "Медицинские состояния:",
      wellnessPrograms: "Оздоровительные программы:",
      readyToDiscuss: "Готовы обсудить свой персонализированный план оздоровления?",
      speakWithYuliya: "Поговорить с Юлией",
      freeConsultation: "Бесплатная консультация",
      clientsTransformed: "Клиентов преобразовано",
      yearsExperience: "Лет опыта",
      
      // Testimonials
      testimonialsTitle: "Истории успеха клиентов",
      testimonialsSubtitle: "Реальные трансформации клиентов, которые испытали наши персонализированные оздоровительные курорты. Их пути исцеления вдохновляют нас каждый день.",
      clientSatisfaction: "Удовлетворенность клиентов",
      clientSatisfactionDesc: "Клиенты сообщают о значительном улучшении своего здоровья и благополучия",
      avgClientRelationship: "Средние отношения с клиентами",
      avgClientRelationshipDesc: "Многие клиенты возвращаются ежегодно для поддержания и оптимизации",
      supportAvailable: "Поддержка доступна",
      supportAvailableDesc: "Непрерывное руководство на протяжении всего вашего оздоровительного путешествия",
      whyClientsChoose: "Почему клиенты выбирают Island of Health",
      whyClientsChooseDesc: "Что делает наши оздоровительные курорты особенными",
      readyToStart: "Готовы начать свою трансформацию?",
      readyToStartDesc: "Присоединяйтесь к сотням довольных клиентов, которые трансформировали свое здоровье и счастье через наши персонализированные оздоровительные курорты. Ваше путешествие начинается с одного звонка.",
      startYourJourney: "Начать свое путешествие",
      
      // Contact
      contactTitle: "Связаться с Island of Health",
      contactSubtitle: "Готовы начать свое оздоровительное путешествие? Свяжитесь с нами сегодня для бесплатной консультации и персонализированной рекомендации программы.",
      speakWithYuliyaToday: "Поговорите с Юлией сегодня",
      clickToCall: "Нажмите, чтобы позвонить сейчас для немедленной помощи",
      visitOurCenter: "Посетите наш центр",
      hours: "Часы работы",
      getDirections: "Получить направления",
      transportationAccommodations: "Транспорт и размещение",
      requestConsultation: "Запросить бесплатную консультацию",
      fullName: "Полное имя",
      phoneNumber: "Номер телефона",
      emailAddress: "Email адрес",
      programInterest: "Интерес к программе",
      selectProgram: "Выберите программу",
      message: "Сообщение",
      messagePlaceholder: "Расскажите нам о ваших целях здоровья и любых конкретных состояниях или проблемах...",
      sendRequest: "Отправить запрос на консультацию",
      thankYou: "Спасибо!",
      thankYouDesc: "Ваш запрос на консультацию был отправлен. Юлия свяжется с вами в течение 24 часов, чтобы обсудить ваши цели оздоровления.",
      
      // Footer
      quickLinks: "Быстрые ссылки",
      ourPrograms: "Наши программы",
      contactUs: "Связаться с нами",
      languagesSpoken: "Языки общения:",
      readyToTransform: "Готовы трансформировать свое здоровье?",
      callForConsultation: "Звоните сейчас для бесплатной консультации и персонализированной рекомендации программы",
      dedicatedToWellness: "Посвящены вашему оздоровительному путешествию.",
      address: "440 S Federal Highway, Unit 201",
      city: "Дирфилд Бич, Флорида",
      hoursText: "Открыто 7 дней: 10:00 до последнего клиента",
      
      // FAQ
      faqTitle: "Часто задаваемые вопросы",
      faqSubtitle: "Все, что вам нужно знать о наших оздоровительных курортах и программах лечения. Не можете найти свой ответ? Звоните нам напрямую по 305-916-1248.",
      stillHaveQuestions: "Все еще есть вопросы?",
      stillHaveQuestionsDesc: "Поговорите напрямую с Юлией для подробных ответов о программах, лечении и персонализированных рекомендациях для ваших целей здоровья.",
      readyToBook: "Готовы забронировать?",
      readyToBookDesc: "Мы рекомендуем бронировать за 2-4 недели заранее, особенно для длинных программ и курортов для пар. Доступность ограничена.",
      whatToPrepare: "Что подготовить:"
    }
  };

  const t = (key) => {
    return translations[currentLanguage][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};