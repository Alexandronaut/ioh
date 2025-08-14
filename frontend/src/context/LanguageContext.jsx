import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Complete translations - English and Russian
const translations = {
  en: {
    // Navigation
    home: "Home",
    programs: "Programs", 
    aboutYuliya: "About Yuliya",
    testimonials: "Testimonials",
    contact: "Contact",
    
    // Hero Section
    luxuryWellness: "LUXURY WELLNESS RETREATS IN PARADISE",
    transformHealth: "Transform Your Health in Paradise",
    personalizedHealing: "Personalized healing programs with oceanview accommodations, gourmet meals, and 5 daily treatments. Experience bio-resonance testing and nutritionist-selected therapies in beautiful Deerfield Beach.",
    callNow: "CALL NOW: 305-916-1248",
    viewPrograms: "VIEW RETREAT PROGRAMS", 
    speakWithYuliya: "SPEAK WITH YULIYA - FREE CONSULTATION",
    
    // Programs Section
    programsTitle: "Wellness Retreat Programs",
    programsSubtitle: "Choose from our signature retreat experiences, each designed to provide comprehensive healing in a luxury oceanview setting with personalized treatment protocols.",
    signatureRetreats: "SIGNATURE RETREATS",
    medicalPrograms: "MEDICAL PROGRAMS", 
    individualTreatments: "INDIVIDUAL TREATMENTS",
    whatsIncluded: "What's Included:",
    mostPopular: "MOST POPULAR",
    callForDetails: "CALL FOR DETAILS",
    getQuote: "GET QUOTE",
    consultNow: "CONSULT NOW",
    learnMore: "LEARN MORE",
    bookBeautyRetreat: "BOOK BEAUTY RETREAT",
    getInfo: "GET INFO",
    bookCouplesRetreat: "BOOK COUPLES RETREAT",
    readyToBegin: "Ready to Begin Your Wellness Journey?",
    readyToBeginDesc: "Speak directly with Yuliya to design your personalized retreat experience. Free consultation to discuss your health goals and program options.",
    callNowBtn: "CALL NOW: 305-916-1248",
    scheduleConsultation: "SCHEDULE CONSULTATION",
    
    // About Section
    aboutTitle: "Meet Yuliya Leshchinskaya",
    aboutSubtitle: "Lead Wellness Specialist & Founder of Island of Health",
    personalApproach: "Personal Approach to Wellness",
    healingPhilosophy: "Our Healing Philosophy", 
    areasOfExpertise: "Areas of Expertise",
    medicalConditions: "Medical Conditions",
    wellnessPrograms: "Wellness Programs",
    clientsTransformed: "Clients Transformed",
    yearsExperience: "Years Experience", 
    readyToDiscuss: "Ready to discuss your wellness goals?",
    freeConsultation: "FREE CONSULTATION",
    
    // Individual Treatments
    individualTreatmentsTitle: "Individual Treatments & Services",
    individualTreatmentsSubtitle: "Professional wellness treatments available as standalone services or as part of comprehensive programs.",
    
    // Testimonials Section
    testimonialsTitle: "Client Success Stories",
    testimonialsSubtitle: "Real results from real people who transformed their health at Island of Health",
    
    // Contact Section
    contactTitle: "Contact & Location",
    contactSubtitle: "Visit us in beautiful Deerfield Beach, Florida for your wellness transformation",
    getInTouch: "Get in Touch",
    visitUs: "Visit Us",
    ourHours: "Our Hours",
    howToReach: "How to Reach Us",
    sendMessage: "Send Message",
    yourName: "Your Name",
    yourEmail: "Your Email", 
    yourPhone: "Your Phone",
    selectProgram: "Select Program",
    yourMessage: "Your Message",
    send: "SEND",
    
    // FAQ
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Common questions about our treatments and programs"
  },
  
  ru: {
    // Navigation
    home: "Главная",
    programs: "Программы",
    aboutYuliya: "О Юлии", 
    testimonials: "Отзывы",
    contact: "Контакты",
    
    // Hero Section
    luxuryWellness: "РОСКОШНЫЕ ОЗДОРОВИТЕЛЬНЫЕ РЕТРИТЫ В РАЮ",
    transformHealth: "Преобразите Свое Здоровье в Раю",
    personalizedHealing: "Персонализированные программы исцеления с проживанием с видом на океан, изысканными блюдами и 5 ежедневными процедурами. Пройдите биорезонансное тестирование и терапию, подобранную нутрициологом, в прекрасном Дирфилд-Бич.",
    callNow: "ЗВОНИТЕ СЕЙЧАС: 305-916-1248", 
    viewPrograms: "ПОСМОТРЕТЬ ПРОГРАММЫ РЕТРИТОВ",
    speakWithYuliya: "ПОГОВОРИТЕ С ЮЛИЕЙ - БЕСПЛАТНАЯ КОНСУЛЬТАЦИЯ",
    
    // Programs Section
    programsTitle: "Программы Оздоровительных Ретритов",
    programsSubtitle: "Выберите из наших фирменных ретритов, каждый из которых разработан для обеспечения комплексного исцеления в роскошной обстановке с видом на океан и персонализированными протоколами лечения.",
    signatureRetreats: "ФИРМЕННЫЕ РЕТРИТЫ",
    medicalPrograms: "МЕДИЦИНСКИЕ ПРОГРАММЫ",
    individualTreatments: "ИНДИВИДУАЛЬНЫЕ ПРОЦЕДУРЫ", 
    whatsIncluded: "Что входит:",
    mostPopular: "САМЫЙ ПОПУЛЯРНЫЙ",
    callForDetails: "ЗВОНИТЕ ЗА ПОДРОБНОСТЯМИ",
    getQuote: "ПОЛУЧИТЬ ПРЕДЛОЖЕНИЕ",
    consultNow: "КОНСУЛЬТАЦИЯ СЕЙЧАС",
    learnMore: "УЗНАТЬ БОЛЬШЕ",
    bookBeautyRetreat: "ЗАБРОНИРОВАТЬ BEAUTY РЕТРИТ",
    getInfo: "ПОЛУЧИТЬ ИНФОРМАЦИЮ", 
    bookCouplesRetreat: "ЗАБРОНИРОВАТЬ ПАРНЫЙ РЕТРИТ",
    readyToBegin: "Готовы Начать Ваше Путешествие к Здоровью?",
    readyToBeginDesc: "Поговорите напрямую с Юлией, чтобы создать персонализированный опыт ретрита. Бесплатная консультация для обсуждения ваших целей здоровья и вариантов программ.",
    callNowBtn: "ЗВОНИТЕ СЕЙЧАС: 305-916-1248",
    scheduleConsultation: "ЗАПЛАНИРОВАТЬ КОНСУЛЬТАЦИЮ",
    
    // About Section
    aboutTitle: "Познакомьтесь с Юлией Лещинской",
    aboutSubtitle: "Ведущий Специалист по Оздоровлению и Основатель Острова Здоровья",
    personalApproach: "Персональный Подход к Оздоровлению",
    healingPhilosophy: "Наша Философия Исцеления",
    areasOfExpertise: "Области Экспертизы", 
    medicalConditions: "Медицинские Состояния",
    wellnessPrograms: "Программы Оздоровления",
    clientsTransformed: "Клиентов Преображено",
    yearsExperience: "Лет Опыта",
    readyToDiscuss: "Готовы обсудить ваши цели оздоровления?",
    freeConsultation: "БЕСПЛАТНАЯ КОНСУЛЬТАЦИЯ",
    
    // Individual Treatments  
    individualTreatmentsTitle: "Индивидуальные Процедуры и Услуги",
    individualTreatmentsSubtitle: "Профессиональные оздоровительные процедуры доступны как отдельные услуги или как часть комплексных программ.",
    
    // Testimonials Section
    testimonialsTitle: "Истории Успеха Клиентов",
    testimonialsSubtitle: "Реальные результаты от реальных людей, которые преобразили свое здоровье в Острове Здоровья",
    
    // Contact Section
    contactTitle: "Контакты и Расположение", 
    contactSubtitle: "Посетите нас в прекрасном Дирфилд-Бич, Флорида, для вашего оздоровительного преображения",
    getInTouch: "Связаться с Нами",
    visitUs: "Посетите Нас",
    ourHours: "Часы Работы",
    howToReach: "Как Добраться",
    sendMessage: "Отправить Сообщение",
    yourName: "Ваше Имя",
    yourEmail: "Ваш Email",
    yourPhone: "Ваш Телефон",
    selectProgram: "Выберите Программу", 
    yourMessage: "Ваше Сообщение",
    send: "ОТПРАВИТЬ",
    
    // FAQ
    faqTitle: "Часто Задаваемые Вопросы",
    faqSubtitle: "Общие вопросы о наших процедурах и программах"
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ru' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;