// Mock data for Island of Health website - Complete Redesign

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
    bio: "With over 15 years of experience in holistic healing and detoxification therapies, Yuliya has dedicated her career to helping clients achieve optimal health through personalized treatment approaches. Her expertise in bio-resonance testing, wellness nutrition, and natural healing methods has helped over 1000+ clients transform their health and well-being.",
    image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAuAEADASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAABQYCAwQHAP/EAC0QAAIBBAEDAwIGAwAAAAAAAAECAwAEBREGEiETMUEVUWEUMnGBkaGxwdHw/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAaEQEBAQEBAQEAAAAAAAAAAAAAAQIREgMx/9oADAMBAAIRAxEAPwDqWq9QGVUdSAOqaOJGBiixmJudLblkBAGz3/6aAl9V+oFVXeMlurGa5iJhluGVWdCFkAA8EefOvbSQAWAI6u+xzKaHjFh+FgkuLNWlWAOkgYjpKsCCwIIPn7v3FaeTctxDjeKa7y2bxFn+qKLpnyCxOlJ0RqsYKyKHdQ3hVX3+4P0pb//Z",
    credentials: [
      "Holistic Healing Expert",
      "Bio-Resonance Specialist", 
      "Wellness Nutrition Consultant",
      "15+ Years Experience",
      "1000+ Clients Transformed"
    ]
  },

  // Hero Images
  heroImages: {
    main: "https://images.unsplash.com/photo-1578041227789-23f4df2fc2ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGlzbGFuZCUyMHBhcmFkaXNlJTIwd2VsbG5lc3N8ZW58MHx8fGJsdWV8MTc1NTEzNTQ4Mnww&ixlib=rb-4.1.0&q=85",
    secondary: "https://images.unsplash.com/photo-1578103677890-f8f4b45222c5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHx0cm9waWNhbCUyMGlzbGFuZCUyMHBhcmFkaXNlJTIwd2VsbG5lc3N8ZW58MHx8fGJsdWV8MTc1NTEzNTQ4Mnww&ixlib=rb-4.1.0&q=85",
    luxury: "https://images.unsplash.com/photo-1437719417032-8595fd9e9dc6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHw0fHx0cm9waWNhbCUyMGlzbGFuZCUyMHBhcmFkaXNlJTIwd2VsbG5lc3N8ZW58MHx8fGJsdWV8MTc1NTEzNTQ4Mnww&ixlib=rb-4.1.0&q=85"
  },

  // Specialized Treatment Programs
  specializedPrograms: [
    {
      category: "Medical Condition Programs",
      programs: [
        {
          name: "Arthritis Program",
          description: "Comprehensive treatment for joint health and mobility improvement using advanced therapeutic methods.",
          treatments: ["Dead Sea Mud", "Collagen Ultrasonic", "Electro Therapy", "Infrared Wrap", "Magnetic Therapy"],
          image: "https://images.unsplash.com/photo-1639162906614-0603b0ae95fd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxzcGElMjBtYXNzYWdlfGVufDB8fHx8MTc1NTEzNTUzN3ww&ixlib=rb-4.1.0&q=85",
          price: "Call for details",
          duration: "7-14 days"
        },
        {
          name: "Psoriasis/Eczema Program", 
          description: "Specialized skin healing protocol using natural therapies and advanced light treatment.",
          treatments: ["Dead Sea Mud", "LED Phototherapy", "Ionic Detox"],
          image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxzcGElMjBtYXNzYWdlfGVufDB8fHx8MTc1NTEzNTUzN3ww&ixlib=rb-4.1.0&q=85",
          price: "Call for details",
          duration: "10-21 days"
        },
        {
          name: "Weight Loss Program",
          description: "Holistic approach to healthy weight management combining detoxification and body contouring.",
          treatments: ["Lymphatic Drainage", "Ionic Detox", "Oxygen Drinks", "Infrared Wrap", "Cupping Massage"],
          image: "https://images.pexels.com/photos/161477/treatment-finger-keep-hand-161477.jpeg",
          price: "Call for details", 
          duration: "14-28 days"
        },
        {
          name: "Fatty Liver Program",
          description: "Liver detoxification and regeneration program using natural cleansing methods.",
          treatments: ["Ionic Detox", "Lymphatic Drainage", "Electro Pressure Therapy", "Green Detox Juice"],
          image: "https://images.pexels.com/photos/3865799/pexels-photo-3865799.jpeg",
          price: "Call for details",
          duration: "14-21 days"
        },
        {
          name: "Diabetes Program",
          description: "Natural support for blood sugar management and metabolic health optimization.",
          treatments: ["Green Detox Drinks", "Ionic Detox", "Lymphatic Platform", "Cupping Massage"],
          image: "https://images.unsplash.com/photo-1488345979593-09db0f85545f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHNwYSUyMHRyZWF0bWVudHxlbnwwfHx8Ymx1ZXwxNzU1MTM1NDg4fDA&ixlib=rb-4.1.0&q=85",
          price: "Call for details",
          duration: "21-28 days"
        },
        {
          name: "Anxiety/Panic Program",
          description: "Relaxation and stress reduction therapy combining massage, aromatherapy and holistic healing.",
          treatments: ["Reflexology Massage", "Cupping Massage", "Collagen Wrap", "Lymphatic Platform", "Aromatherapy"],
          image: "https://images.unsplash.com/photo-1427097829427-56a905bf7004?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHx3ZWxsbmVzcyUyMHNwYSUyMHRyZWF0bWVudHxlbnwwfHx8Ymx1ZXwxNzU1MTM1NDg4fDA&ixlib=rb-4.1.0&q=85",
          price: "Call for details",
          duration: "7-14 days"
        }
      ]
    }
  ],

  // Individual Treatments
  individualTreatments: [
    {
      name: "Bio Resonance Computer Diagnostic Test",
      description: "Advanced computerized testing to identify health imbalances and create personalized treatment plans.",
      category: "Diagnostic",
      price: "Call for pricing",
      duration: "60-90 minutes"
    },
    {
      name: "Lymphatic Drainage",
      description: "Gentle massage technique to stimulate lymphatic system and reduce toxins and inflammation.",
      category: "Detox",
      price: "Call for pricing", 
      duration: "60 minutes"
    },
    {
      name: "Ionic Detox",
      description: "Foot bath detoxification using ionization to draw toxins from the body through the feet.",
      category: "Detox",
      price: "Call for pricing",
      duration: "30 minutes"
    },
    {
      name: "LED Phototherapy for Skin Problems",
      description: "Advanced light therapy for acne, aging, and various skin conditions using medical-grade LED technology.",
      category: "Skin Care",
      price: "Call for pricing",
      duration: "30-45 minutes"
    },
    {
      name: "Ear Candling Treatment",
      description: "Traditional therapy for ear cleaning and relaxation using natural beeswax candles.",
      category: "Wellness",
      price: "Call for pricing",
      duration: "45 minutes"
    },
    {
      name: "Ultrasonic Cavitation",
      description: "Non-invasive body contouring treatment using ultrasound technology for fat reduction.",
      category: "Body Contouring",
      price: "Call for pricing",
      duration: "45-60 minutes"
    },
    {
      name: "Collagen Body Wrap with Infrared",
      description: "Anti-aging treatment combining collagen application with infrared heat for skin rejuvenation.",
      category: "Anti-Aging",
      price: "Call for pricing",
      duration: "90 minutes"
    },
    {
      name: "Parasites Test, Heavy Metal Test",
      description: "Comprehensive testing to identify parasites and heavy metal toxicity using bio-resonance technology.",
      category: "Diagnostic",
      price: "Call for pricing",
      duration: "30-45 minutes"
    },
    {
      name: "Nutrition and Diet Plan Consultation",
      description: "Personalized nutrition planning based on bio-resonance testing and individual health needs.",
      category: "Consultation",
      price: "Call for pricing",
      duration: "60-90 minutes"
    },
    {
      name: "Cupping Massage",
      description: "Traditional therapy using suction cups to improve circulation and reduce muscle tension.",
      category: "Massage",
      price: "Call for pricing",
      duration: "60 minutes"
    },
    {
      name: "Infrared Sauna",
      description: "Deep heat therapy using infrared technology for detoxification and relaxation.",
      category: "Detox",
      price: "Call for pricing",
      duration: "30-45 minutes"
    },
    {
      name: "Lymphatic Platform Foot Massage",
      description: "Specialized foot massage using lymphatic stimulation platform for improved circulation.",
      category: "Massage",
      price: "Call for pricing",
      duration: "30 minutes"
    },
    {
      name: "Reflexology Massage",
      description: "Therapeutic foot massage targeting reflex points corresponding to organs and body systems.",
      category: "Massage",
      price: "Call for pricing",
      duration: "60 minutes"
    },
    {
      name: "Oxygen Cocktail",
      description: "Oxygen-enriched drink to boost energy, improve metabolism and enhance overall wellness.",
      category: "Wellness",
      price: "Call for pricing",
      duration: "15 minutes"
    },
    {
      name: "Classical Facial",
      description: "Traditional European facial with deep cleansing, extraction, and hydration for all skin types.",
      category: "Skin Care",
      price: "Call for pricing",
      duration: "90 minutes"
    },
    {
      name: "Hot Mud and Sea Salt Application",
      description: "Therapeutic body treatment using mineral-rich Dead Sea mud and salt for skin purification.",
      category: "Body Treatment",
      price: "Call for pricing", 
      duration: "60 minutes"
    },
    {
      name: "Electromagnetic Therapy",
      description: "Advanced therapy using electromagnetic fields to promote healing and reduce inflammation.",
      category: "Therapy",
      price: "Call for pricing",
      duration: "45 minutes"
    },
    {
      name: "Electromagnetic Acupuncture",
      description: "Modern acupuncture technique using electromagnetic stimulation for enhanced therapeutic effects.",
      category: "Therapy",
      price: "Call for pricing",
      duration: "60 minutes"
    },
    {
      name: "Paraffin Hand Application",
      description: "Moisturizing hand treatment using warm paraffin wax for soft, smooth skin.",
      category: "Hand Care",
      price: "Call for pricing",
      duration: "30 minutes"
    },
    {
      name: "Collagen Mask with Ultrasound Facial",
      description: "Anti-aging facial combining collagen mask with ultrasonic technology for deep penetration.",
      category: "Anti-Aging",
      price: "Call for pricing",
      duration: "90 minutes"
    },
    {
      name: "Head Massage",
      description: "Relaxing scalp and head massage to relieve tension and promote circulation.",
      category: "Massage",
      price: "Call for pricing",
      duration: "45 minutes"
    },
    {
      name: "Ozonotherapy",
      description: "Oxygen therapy using ozone to boost immune system and promote healing.",
      category: "Therapy",
      price: "Call for pricing",
      duration: "45 minutes"
    },
    {
      name: "Hot Stone Massage",
      description: "Therapeutic massage using heated stones to relax muscles and improve circulation.",
      category: "Massage",
      price: "Call for pricing",
      duration: "90 minutes"
    },
    {
      name: "Meditation Classes",
      description: "Guided meditation sessions for stress reduction and mental wellness. Included with retreat packages.",
      category: "Wellness",
      price: "Included with retreats, call for standalone pricing",
      duration: "45-60 minutes"
    }
  ],

  // Retreat Programs (Existing)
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
        "5 personalized treatments per day", 
        "Airport transportation",
        "Meditation classes",
        "Bio-resonance testing",
        "Nutrition consultation"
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
        "Bio-resonance testing",
        "Nutrition consultation",
        "Follow-up support plan"
      ],
      price: "Call for pricing",
      popular: false
    }
  ],

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "Maria Rodriguez",
      location: "Miami, FL",
      program: "Arthritis Program",
      rating: 5,
      text: "After years of joint pain, Yuliya's arthritis program gave me my life back. The combination of Dead Sea mud and magnetic therapy was incredible. I can walk without pain for the first time in years!",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b647?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "John Smith", 
      location: "New York, NY",
      program: "Weight Loss Program",
      rating: 5,
      text: "Lost 25 pounds in 3 weeks! The lymphatic drainage and ionic detox combination was amazing. Yuliya's personalized approach made all the difference. Highly recommend!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Sarah Johnson",
      location: "California, CA", 
      program: "Anxiety/Panic Program",
      rating: 5,
      text: "The anxiety program changed my life. The combination of reflexology, aromatherapy, and meditation gave me tools to manage my anxiety naturally. Thank you Yuliya!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
    }
  ],

  // FAQ
  faq: [
    {
      question: "What is bio-resonance testing?",
      answer: "Bio-resonance testing is a non-invasive diagnostic method that analyzes your body's electromagnetic frequencies to identify health imbalances and create personalized treatment plans."
    },
    {
      question: "How long do I need to stay for treatment?",
      answer: "Treatment duration varies by program. Individual treatments can be single sessions, while specialized programs range from 7-28 days depending on your condition and goals."
    },
    {
      question: "Are the treatments safe?",
      answer: "Yes, all our treatments are natural, non-invasive, and safe. Yuliya has over 15 years of experience and follows strict safety protocols for all procedures."
    },
    {
      question: "Do you accept insurance?",
      answer: "We are a private wellness center and do not accept insurance. However, we can provide receipts for potential HSA/FSA reimbursement. Please call for pricing information."
    },
    {
      question: "What should I expect during my first visit?",
      answer: "Your first visit includes a comprehensive consultation, bio-resonance testing, and a personalized treatment plan discussion. We'll explain all recommended treatments and answer your questions."
    }
  ]
};

export default mockData;