// Mock data for Island of Health website

export const mockData = {
  // Company Information
  company: {
    name: "Island of Health",
    tagline: "Wellness and Detox Center",
    phone: "305-916-1248",
    address: "440 S Federal Highway, Unit 201, Deerfield Beach, Florida",
    hours: "Open 7 days a week from 10 AM to last client",
    mission: "Help clients achieve a healthy and happy lifestyle through personalized holistic treatments",
    philosophy: "Heal yourself from inside out - individualized treatment plans"
  },

  // Founder Information
  founder: {
    name: "Yuliya Leshchinskaya",
    title: "Lead Wellness Specialist & Founder",
    bio: "With years of experience in holistic healing and detoxification therapies, Yuliya has dedicated her career to helping clients achieve optimal health through personalized treatment approaches. Her expertise in wellness and natural healing methods has helped countless clients transform their health and well-being.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  },

  // Retreat Programs
  retreatPrograms: [
    {
      id: 1,
      name: "7 Nights Wellness Retreat",
      type: "Complete wellness immersion",
      duration: "7 nights",
      description: "Perfect introduction to our healing approach with comprehensive treatments and ocean view accommodations",
      includes: [
        "Oceanview accommodations near hotel and beach",
        "Homemade lunch and dinner daily",
        "Daily oxygen cocktails and green detox cocktails",
        "5 personalized treatments per day",
        "Airport transportation",
        "Meditation classes",
        "Bio-resonance testing"
      ],
      price: "Call for pricing",
      popular: false
    },
    {
      id: 2,
      name: "9 Nights Wellness Retreat",
      type: "Extended healing program",
      duration: "9 nights",
      description: "Deeper healing journey with extended time for transformation and wellness optimization",
      includes: [
        "Oceanview accommodations near hotel and beach",
        "Homemade lunch and dinner daily",
        "Daily oxygen cocktails and green detox cocktails",
        "5 personized treatments per day",
        "Airport transportation",
        "Meditation classes",
        "Extended bio-resonance analysis",
        "Nutritionist consultations"
      ],
      price: "Call for pricing",
      popular: true
    },
    {
      id: 3,
      name: "14 Nights Wellness Retreat", 
      type: "Comprehensive health transformation",
      duration: "14 nights",
      description: "Complete wellness transformation with extensive treatment protocols and lifestyle integration",
      includes: [
        "Oceanview accommodations near hotel and beach",
        "Homemade lunch and dinner daily",
        "Daily oxygen cocktails and green detox cocktails",
        "5 personalized treatments per day",
        "Airport transportation",
        "Meditation classes",
        "Comprehensive bio-resonance testing",
        "Multiple nutritionist consultations",
        "Take-home wellness plan"
      ],
      price: "Call for pricing",
      popular: false
    },
    {
      id: 4,
      name: "2 Night Staycation",
      type: "Perfect for locals",
      duration: "2 nights",
      description: "Quick rejuvenation retreat for local clients seeking immediate wellness benefits",
      includes: [
        "Comfortable local accommodations",
        "Meals included",
        "Oxygen and detox cocktails", 
        "Targeted treatment sessions",
        "Meditation session"
      ],
      price: "Call for pricing",
      popular: false
    }
  ],

  // Specialized Programs
  specializedPrograms: [
    {
      category: "Medical Condition Programs",
      programs: [
        {
          name: "Osteoporosis Recovery Program",
          description: "Bone health restoration through specialized treatments",
          treatments: ["Dead Sea mud therapy", "Electromagnetic therapy", "Nutritional counseling"]
        },
        {
          name: "Rheumatoid Arthritis Relief Program", 
          description: "Joint health and pain management with natural healing",
          treatments: ["Collagen ultrasonic", "Electro therapy", "Infrared wrap", "Magnetic therapy"]
        },
        {
          name: "Weight Loss Detox Program",
          description: "Complete metabolism reset and body transformation",
          treatments: ["Lymphatic drainage", "Ionic detox", "Infrared wrap", "Cupping massage"]
        },
        {
          name: "Anxiety & Depression Program",
          description: "Mental wellness restoration through holistic approach",
          treatments: ["Reflexology massage", "Aromatherapy", "Collagen wrap", "Lymphatic platform"]
        }
      ]
    },
    {
      category: "Women's Beauty Retreats",
      programs: [
        {
          name: "Facial Detox & Beauty",
          description: "Complete facial rejuvenation and skin transformation",
          treatments: ["Collagen ultrasound facial", "Microneedling", "LED phototherapy", "Classical facial"]
        },
        {
          name: "Anti-Aging Wellness",
          description: "Comprehensive anti-aging approach combining inner and outer beauty",
          treatments: ["Collagen body wrap", "Ultrasonic cavitation", "Infrared treatments", "Nutrition planning"]
        }
      ]
    },
    {
      category: "Couples Wellness Programs", 
      programs: [
        {
          name: "Romantic Relaxing Weekend",
          description: "Perfect for couples seeking connection and wellness together",
          treatments: ["Couples massage", "Shared meditation", "Romantic accommodations", "Joint treatments"]
        },
        {
          name: "Couples Healing Journey",
          description: "Comprehensive wellness program designed for two",
          treatments: ["Synchronized treatments", "Couples nutrition planning", "Joint detox programs"]
        }
      ]
    }
  ],

  // Individual Treatments
  individualTreatments: [
    {
      name: "Bio Resonance Computer Diagnostic Test",
      description: "Comprehensive health analysis to determine personalized treatment plan",
      duration: "60 minutes",
      price: "Call for pricing"
    },
    {
      name: "Lymphatic Drainage",
      description: "Stimulate lymphatic system to remove toxins and reduce swelling",
      duration: "45 minutes", 
      price: "Call for pricing"
    },
    {
      name: "Ionic Detox",
      description: "Remove toxins through feet using ionic cleansing technology",
      duration: "30 minutes",
      price: "Call for pricing"
    },
    {
      name: "Infrared Sauna",
      description: "Deep penetrating heat therapy for detoxification and relaxation",
      duration: "30 minutes",
      price: "Call for pricing"
    },
    {
      name: "Collagen Ultrasound Facial",
      description: "Anti-aging facial treatment using ultrasound and collagen",
      duration: "60 minutes", 
      price: "Call for pricing"
    },
    {
      name: "Cupping Massage",
      description: "Traditional cupping therapy combined with therapeutic massage",
      duration: "45 minutes",
      price: "Call for pricing"
    }
  ],

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "Jane Gordon",
      location: "Chicago",
      program: "7 Days Wellness Retreat",
      quote: "7 days program was very helpful and amazing! Started feeling better after 5 days!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 2,
      name: "Emily and Gregory Parchom",
      location: "New York", 
      program: "Couples Wellness Retreat",
      quote: "Visiting for 3 years. Everything perfect - food, treatments, entertainment! Incredible results!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 3,
      name: "Nataly Lemovski & Greta Dolchek",
      location: "Miami",
      program: "14 Days Transformation",
      quote: "Incredible attention, professionalism, and special care. The treatments exceeded our expectations!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"
    }
  ],

  // FAQ Data
  faq: [
    {
      question: "What Should I Bring to My Wellness Retreat?",
      answer: "Bring recent blood test (within 3-6 months), gym clothes, socks for lymphatic drainage, complete medication list, and comfortable clothing. Call 305-916-1248 for complete packing checklist."
    },
    {
      question: "How Long Do the Procedures Take?",
      answer: "Daily treatment sessions are approximately 3 hours total with 5 treatments scheduled throughout the day. Individual treatments vary by type. Call 305-916-1248 for detailed scheduling."
    },
    {
      question: "Can I Order Package Without Food Included?",
      answer: "Yes! We offer flexible packages with accommodations and treatments only. Customizable options available to fit your preferences and budget."
    },
    {
      question: "Do You Offer Vegetarian Options?",
      answer: "Absolutely! We provide complete plant-based menus with fresh, organic ingredients. Nutritionist-designed vegetarian and vegan meals support your healing journey."
    },
    {
      question: "Do You Provide Transportation?",
      answer: "Private transportation available for additional charge including airport pickup/drop-off and local transportation for tours and excursions."
    }
  ],

  // Languages
  languages: {
    en: "English",
    ru: "Русский"
  }
};

export default mockData;