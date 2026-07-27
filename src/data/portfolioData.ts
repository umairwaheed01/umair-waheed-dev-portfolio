import { ProfileInfo, Skill, Service, Experience, CaseStudy, Education, Certification } from '../types';

export const profileData: ProfileInfo = {
  name: "Umair Waheed",
  headline: "Senior Flutter Developer & Software Engineer",
  roles: [
    "Flutter Specialist",
    "Software Engineer @ Ministry of IT",
    "IoT Systems Architect",
    "Cross-Platform Mobile Engineer"
  ],
  location: "Haripur, KPK / Islamabad, Pakistan",
  email: "umairwaheed178@gmail.com",
  phone: "+92 3121565310",
  whatsapp: "https://wa.me/923121565310",
  linkedin: "https://linkedin.com/in/umair-waheed-70051a24a",
  github: "https://github.com/umairwaheed",
  bio: "Dedicated Software Engineer with hands-on experience in Flutter mobile development, IoT system integration, and cross-platform UI/UX design. Currently engineering national digital innovation programs at Ignite Islamabad under the Ministry of IT.",
  aboutText: `I am a forward-thinking Software Engineer specializing in cross-platform mobile development using Flutter, Dart, and IoT cloud ecosystems. Currently serving in the SEED Department at Ignite Islamabad (National Technology Fund, Ministry of IT), I architect resilient mobile applications that power national tech and entrepreneurship initiatives.

My engineering philosophy combines Clean Architecture with user-centric design principles. From engineering real-time hardware telemetry control over MQTT and HiveMQ Cloud (recognized with the Best Thesis Award at the University of Haripur) to building high-throughput mobile shopping engines and AI companions, I build software designed for scale, speed, and effortless user experience.`,
  profileImage: "/src/assets/images/umair_headshot_1785135972151.jpg",
  resumePdfUrl: "#resume-viewer",
  stats: [
    { label: "Engineering Impact", value: "National Level", subtext: "Ministry of IT Initiatives" },
    { label: "Award Distinction", value: "Best Thesis", subtext: "IoT & Flutter Innovations" },
    { label: "Core Expertise", value: "Flutter & IoT", subtext: "Clean Arch & REST/MQTT" },
    { label: "Client Satisfaction", value: "100%", subtext: "High-Performance Apps" }
  ]
};

export const skillsData: Skill[] = [
  // Mobile & Core
  {
    id: "flutter",
    name: "Flutter",
    category: "mobile",
    proficiency: 95,
    yearsOfExperience: "3+ yrs",
    description: "Cross-platform mobile apps with fluid custom widgets, 60fps animations, and native device bridge integration.",
    iconName: "Smartphone",
    featured: true
  },
  {
    id: "dart",
    name: "Dart",
    category: "mobile",
    proficiency: 95,
    yearsOfExperience: "3+ yrs",
    description: "Strongly typed OOP language with asynchronous streams, isolates, and ahead-of-time (AOT) compilation.",
    iconName: "Code2",
    featured: true
  },
  {
    id: "clean_architecture",
    name: "Clean Architecture",
    category: "tools",
    proficiency: 90,
    yearsOfExperience: "3+ yrs",
    description: "Layered domain-driven design separating Data, Domain, and Presentation layers for testable and maintainable codebases.",
    iconName: "Layers",
    featured: true
  },
  {
    id: "state_management",
    name: "State Management (BLoC/Provider/GetX)",
    category: "mobile",
    proficiency: 92,
    yearsOfExperience: "3+ yrs",
    description: "Reactive state management architectures isolating business logic from UI widgets with zero memory leaks.",
    iconName: "Cpu",
    featured: true
  },
  
  // Backend & Cloud
  {
    id: "firebase",
    name: "Firebase & Firestore",
    category: "backend",
    proficiency: 92,
    yearsOfExperience: "3+ yrs",
    description: "Real-time databases, Firebase Authentication, Cloud Storage, Security Rules, FCM Push Notifications.",
    iconName: "Flame",
    featured: true
  },
  {
    id: "rest_apis",
    name: "REST API Integration",
    category: "backend",
    proficiency: 94,
    yearsOfExperience: "3+ yrs",
    description: "HTTP/Dio client integration, interceptors, dynamic JSON serialization, JWT auth refresh tokens, response caching.",
    iconName: "Globe",
    featured: true
  },
  {
    id: "supabase",
    name: "Supabase & PostgreSQL",
    category: "backend",
    proficiency: 85,
    yearsOfExperience: "2+ yrs",
    description: "Open-source Firebase alternative with real-time relational PostgreSQL subscriptions and row-level security.",
    iconName: "Database",
    featured: false
  },
  {
    id: "sqlite_hive",
    name: "SQLite & Hive Storage",
    category: "backend",
    proficiency: 90,
    yearsOfExperience: "3+ yrs",
    description: "Ultra-fast local key-value and relational persistence engines for offline-first mobile applications.",
    iconName: "HardDrive",
    featured: false
  },

  // Hardware & IoT
  {
    id: "esp32",
    name: "ESP32 & Microcontrollers",
    category: "iot",
    proficiency: 92,
    yearsOfExperience: "2+ yrs",
    description: "Hardware micro-controller programming, GPIO relay control, WiFi provisioning, sensor data reading.",
    iconName: "Zap",
    featured: true
  },
  {
    id: "mqtt",
    name: "MQTT Protocol & HiveMQ Cloud",
    category: "iot",
    proficiency: 94,
    yearsOfExperience: "2+ yrs",
    description: "Lightweight publish/subscribe messaging protocol for low-latency hardware telemetry streams and mobile sync.",
    iconName: "Radio",
    featured: true
  },
  {
    id: "wifi_device_control",
    name: "WiFi Device Control",
    category: "iot",
    proficiency: 90,
    yearsOfExperience: "2+ yrs",
    description: "Local socket & cloud-based smart appliance communication pipelines with real-time status telemetry.",
    iconName: "Wifi",
    featured: false
  },

  // Tools & Languages
  {
    id: "git",
    name: "Git & Version Control",
    category: "tools",
    proficiency: 92,
    yearsOfExperience: "3+ yrs",
    description: "Branching strategies, pull requests, release tagging, merge conflict resolution, team collaboration workflows.",
    iconName: "GitBranch",
    featured: false
  },
  {
    id: "figma",
    name: "UI/UX & Figma",
    category: "tools",
    proficiency: 88,
    yearsOfExperience: "3+ yrs",
    description: "Pixel-perfect visual design translation, interactive wireframing, design system token alignment.",
    iconName: "Figma",
    featured: false
  },
  {
    id: "android_studio_vscode",
    name: "Android Studio & VS Code",
    category: "tools",
    proficiency: 95,
    yearsOfExperience: "4+ yrs",
    description: "Advanced Flutter debugging, memory profiling, APK compilation, native Android build configuration.",
    iconName: "Terminal",
    featured: false
  },
  {
    id: "languages_c_java",
    name: "Java, C# & C++",
    category: "tools",
    proficiency: 85,
    yearsOfExperience: "3+ yrs",
    description: "Object-oriented software fundamentals, native Android plugins, performance algorithms, system logic.",
    iconName: "Binary",
    featured: false
  }
];

export const servicesData: Service[] = [
  {
    id: "flutter_app_dev",
    title: "Flutter Mobile App Development",
    shortDesc: "End-to-end iOS and Android applications built with a unified, high-performance Flutter codebase.",
    fullDesc: "I build responsive, fluid, and scalable cross-platform mobile apps. From architecture design to app store release, every screen is optimized for 60fps performance and native touch responsiveness.",
    icon: "Smartphone",
    deliverables: ["Cross-platform iOS & Android APK/IPA", "Clean Architecture & State Management", "Custom Widget UI Design", "App Store & Play Store Publishing"],
    popular: true
  },
  {
    id: "cross_platform_apps",
    title: "Cross-Platform Ecosystems",
    shortDesc: "Unified digital solutions across mobile, tablet, desktop, and web with consistent design systems.",
    fullDesc: "Eliminate code duplication across platforms. I build robust multi-screen ecosystems with shared business logic and responsive layouts tailored to screen breakpoints.",
    icon: "Layout",
    deliverables: ["Adaptive Screen Layouts", "Shared Domain & Data Logic", "Responsive Navigation Drawer", "Universal Asset Systems"]
  },
  {
    id: "firebase_integration",
    title: "Firebase & Cloud Backend Sync",
    shortDesc: "Real-time database synchronization, dynamic user authentication, and push notifications.",
    fullDesc: "Complete backend setup without complex server maintenance. I integrate Firebase Firestore, Authentication, Security Rules, Cloud Functions, and Firebase Cloud Messaging (FCM).",
    icon: "Flame",
    deliverables: ["Firebase Auth (Email, Google, Phone)", "Firestore Schema & Security Rules", "Cloud Storage for Media", "FCM Push Notification Triggers"],
    popular: true
  },
  {
    id: "rest_api_integration",
    title: "REST & GraphQL API Integration",
    shortDesc: "Secure, high-speed API connections with robust error handling, token refresh, and caching.",
    fullDesc: "Connect your app to any backend or microservices infrastructure. Includes automatic JWT token refreshes, interceptors for request tracing, and offline-first data caching.",
    icon: "Globe",
    deliverables: ["HTTP/Dio Network Layer", "JWT & OAuth Authentication", "Dynamic JSON Deserialization", "Offline Cache Sync with Hive"]
  },
  {
    id: "iot_solutions",
    title: "Smart Home & IoT Mobile Systems",
    shortDesc: "Real-time hardware control, ESP32 integration, and MQTT telemetry visualization.",
    fullDesc: "Connect mobile apps to microcontrollers and smart devices. Leveraging MQTT protocols over HiveMQ Cloud, I build real-time hardware telemetry dashboards with instant relay control.",
    icon: "Zap",
    deliverables: ["ESP32 Hardware & MQTT Pub/Sub", "HiveMQ Cloud Messaging Pipeline", "WiFi Provisioning Workflows", "Live Gauge & Telemetry Charts"],
    popular: true
  },
  {
    id: "ui_ux_design",
    title: "UI/UX Design & Prototyping",
    shortDesc: "Pixel-perfect interface design, interactive micro-animations, and design system creation.",
    fullDesc: "Design interfaces that feel effortless to navigate. Inspired by Apple, Linear, and Stripe design standards, I create human-centered interfaces with subtle micro-interactions.",
    icon: "Palette",
    deliverables: ["Figma Design Systems", "Interactive Mobile Prototypes", "Dark & Light Mode Themes", "Micro-animations & Lottie FX"]
  },
  {
    id: "app_performance",
    title: "App Performance & Code Audits",
    shortDesc: "Diagnostic code refactoring, memory leak elimination, and build size reduction.",
    fullDesc: "Is your app stuttering or draining battery? I conduct deep memory profiling, eliminate unnecessary widget rebuilds, optimize image assets, and speed up cold launch times.",
    icon: "Activity",
    deliverables: ["Memory Profile & Leak Fixes", "Widget Rebuild Optimization", "APK & IPA Size Compression", "Launch Time Acceleration"]
  },
  {
    id: "app_publishing",
    title: "App Store Publishing & Maintenance",
    shortDesc: "Seamless deployment to Apple App Store and Google Play Store with full compliance.",
    fullDesc: "Navigating store approvals can be tricky. I handle App Store Connect setup, Play Console credentials, screenshot generation, privacy policy compliance, and app release pipelines.",
    icon: "UploadCloud",
    deliverables: ["Store Listing Optimization", "Signing Keys & Provisioning Profiles", "Compliance & Privacy Check", "Version Release Management"]
  }
];

export const experienceData: Experience[] = [
  {
    id: "ignite_ministry_it",
    role: "Software Engineer (Flutter / SEED Department)",
    company: "Ignite Islamabad — National Technology Fund",
    department: "Ministry of IT & Telecommunication",
    period: "Feb 2026 – Present",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    description: [
      "Architecting and delivering national technology and entrepreneurship mobile initiatives under the SEED Department, aligned with the Ministry of IT digital vision.",
      "Collaborating with government technical advisors, cross-functional engineering teams, and startup founders to deploy secure, scalable mobile software.",
      "Applying Flutter, Clean Architecture, and IoT expertise to engineer high-throughput digital platforms in a fast-paced, mission-driven national ecosystem."
    ],
    keyAchievements: [
      "Engineered mobile app architectures supporting government-aligned digital innovation programs.",
      "Implemented secure authentication and RESTful API integrations across multi-tenant enterprise projects.",
      "Optimized Flutter application performance, maintaining 60fps UI responsiveness across low-end mobile devices."
    ],
    technologies: ["Flutter", "Dart", "Clean Architecture", "Firebase", "REST APIs", "IoT", "Git", "Agile"],
    logoText: "IGNITE",
    current: true
  },
  {
    id: "amazon_va",
    role: "Virtual Assistant — E-Commerce Operations",
    company: "Amazon Operations",
    period: "2024 – 2025",
    location: "Remote",
    type: "Contract",
    description: [
      "Managed and optimized high-volume product listings, ensuring accurate metadata, keyword ranking, and price competitiveness.",
      "Handled operational administrative workflows including order tracking, inventory audit logs, and customer support resolution.",
      "Utilized data analytics tools to evaluate sales performance and product catalog optimization opportunities."
    ],
    keyAchievements: [
      "Maintained 99%+ operational accuracy in product listing maintenance and stock tracking.",
      "Automated catalog reporting tasks using structured data parsing tools."
    ],
    technologies: ["E-Commerce Analytics", "Data Management", "Catalog Optimization", "Inventory Tracking"],
    logoText: "AMAZON",
    current: false
  }
];

export const projectsData: CaseStudy[] = [
  {
    id: "enterprise_ecommerce",
    title: "Enterprise E-Commerce Platform",
    subtitle: "High-Throughput Mobile Shopping Engine with Admin Management Suite",
    category: "Mobile & Cloud",
    coverImage: "/src/assets/images/enterprise_ecommerce_1785136028778.jpg",
    tags: ["Flutter", "Firebase", "Stripe", "BLoC", "Cloud Functions", "FCM"],
    problem: "Traditional cross-platform shopping applications frequently suffer from state desynchronization between user shopping carts, live inventory stock changes, and admin dashboard operations.",
    solution: "Engineered a BLoC-driven Flutter mobile architecture paired with Firebase Firestore real-time streams and Stripe secure payment processing. Included an administrative panel for instant product stock updates, order lifecycle tracking, and FCM push notifications.",
    architecture: "Clean Architecture split into Data (Repositories & Data Sources), Domain (Use Cases & Entities), and Presentation (BLoC States & UI Widgets). Offline cart cached locally via Hive.",
    keyFeatures: [
      "Dual Mobile App Ecosystem (Customer Shop + Merchant Admin)",
      "Instant Cart Sync & Wishlist Management",
      "Stripe Payment Gateway Integration with SSL Security",
      "Real-time Order Status Tracking with Push Notifications (FCM)",
      "Advanced Search with Dynamic Filter Pills and Category Drilldowns"
    ],
    technicalChallenges: [
      "Handling concurrent payment updates while preserving cart state during network drops.",
      "Optimizing heavy image catalog scrolling with cached network image memory management."
    ],
    results: [
      { label: "Cart Drop-off Reduction", value: "-35%" },
      { label: "Inventory Sync Latency", value: "<100ms" },
      { label: "UI Frame Rate", value: "60 FPS" }
    ],
    githubUrl: "https://github.com/umairwaheed/enterprise-flutter-ecommerce",
    demoUrl: "https://ecommerce-demo.umairwaheed.dev",
    interactiveType: "ecommerce"
  },
  {
    id: "ai_chat_assistant",
    title: "AI Multimodal Chat Assistant",
    subtitle: "Next-Gen AI Companion Powered by Gemini API & Voice Processing",
    category: "Artificial Intelligence",
    coverImage: "/src/assets/images/ai_assistant_app_1785136008475.jpg",
    tags: ["Flutter", "Gemini API", "OpenAI", "Speech-to-Text", "Hive", "Markdown"],
    problem: "Mobile AI conversational interfaces often feel unresponsive due to full response buffering before text rendering and lack multi-modal input support on mobile platforms.",
    solution: "Integrated Google Gemini API Server-Sent Events (SSE) streaming directly into custom Flutter text renderers. Built voice input audio recording, image visual analysis, and encrypted local conversation history.",
    architecture: "StateNotifier / Riverpod architecture managing continuous stream subscriptions, audio buffer encoding, and local encrypted Hive storage for offline history.",
    keyFeatures: [
      "Real-Time Response Streaming with Typing Haptics",
      "Multimodal Image Analysis (Camera & Gallery Input)",
      "Voice Input Speech-to-Text Conversion",
      "Syntax-Highlighted Code Block Cards with One-Tap Copy",
      "Encrypted Local Chat History Storage"
    ],
    technicalChallenges: [
      "Preventing layout thrashing during ultra-fast streaming text tokens.",
      "Compressing user image uploads on-device before sending to Gemini vision endpoints."
    ],
    results: [
      { label: "Token Streaming Speed", value: "~45 t/s" },
      { label: "Image Processing Time", value: "<1.2s" },
      { label: "User Satisfaction Score", value: "4.9/5" }
    ],
    githubUrl: "https://github.com/umairwaheed/gemini-flutter-ai-assistant",
    demoUrl: "https://ai-assistant-demo.umairwaheed.dev",
    interactiveType: "ai"
  },
  {
    id: "smart_home_iot",
    title: "Smart Home IoT Platform (Award-Winning FYP)",
    subtitle: "Real-Time Hardware Telemetry & Relay Control via ESP32 & MQTT",
    category: "IoT & Hardware",
    coverImage: "/src/assets/images/iot_smart_home_1785135991430.jpg",
    tags: ["Flutter", "ESP32", "MQTT", "HiveMQ Cloud", "Firebase", "Microcontrollers"],
    problem: "Smart home applications using traditional HTTP polling introduce 2 to 5 second latency delays when toggling physical electrical switches, causing poor user feedback.",
    solution: "Engineered an end-to-end IoT platform connecting Flutter mobile clients directly to ESP32 microcontrollers using MQTT protocol over HiveMQ Cloud broker. Awarded Best Thesis Award at University of Haripur.",
    architecture: "Embedded C++ on ESP32 running FreeRTOS tasks connected to HiveMQ TLS MQTT broker. Flutter app uses MQTT Client package listening to topic subscriptions for instantaneous state toggles.",
    keyFeatures: [
      "Sub-50ms Physical Relay Control over WiFi & Mobile Data",
      "Live Gauge Telemetry Charts (Temperature, Humidity, Power Usage)",
      "Smart Device WiFi Provisioning Wizard via Local AP Mode",
      "Automated Scheduled Routines & Scene Triggering",
      "Live Hardware Connection Diagnostic Logs"
    ],
    technicalChallenges: [
      "Maintaining persistent MQTT TLS sockets over cellular networks without draining mobile battery.",
      "Handling reconnect handshakes gracefully when ESP32 microcontrollers temporarily drop WiFi signal."
    ],
    results: [
      { label: "Hardware Relay Latency", value: "<45ms" },
      { label: "Thesis Award", value: "Best FYP" },
      { label: "MQTT Socket Uptime", value: "99.9%" }
    ],
    githubUrl: "https://github.com/umairwaheed/smart-home-esp32-flutter-mqtt",
    demoUrl: "https://iot-demo.umairwaheed.dev",
    interactiveType: "iot"
  },
  {
    id: "food_delivery_platform",
    title: "On-Demand Food Delivery Platform",
    subtitle: "Tri-Party Mobile Ecosystem with Real-Time Google Maps Route Tracking",
    category: "Mobile & Logistics",
    coverImage: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=80",
    tags: ["Flutter", "Google Maps", "Firebase", "REST API", "Geolocator", "FCM"],
    problem: "Real-time delivery driver tracking applications suffer from battery drain on driver devices and jerky map marker movements on customer screens.",
    solution: "Created a tri-party mobile system (Customer App, Restaurant Vendor Panel, Driver Delivery App) featuring smooth map marker interpolation, optimized location stream sampling, and instant order state machines.",
    architecture: "Provider pattern with distance-filtered Geolocator position streams published to Firebase Realtime Database and consumed by Customer Google Maps view controllers.",
    keyFeatures: [
      "Customer Food Ordering with Custom Item Add-ons",
      "Restaurant Live Order Acceptance Dashboard",
      "Driver Delivery App with Turn-by-Turn GPS Navigation",
      "Smooth Animated Map Vehicle Movement along Polylines",
      "In-App Chat & Instant Order Status Notifications"
    ],
    technicalChallenges: [
      "Calculating optimal polyline routes dynamically using Google Directions API without exceeding rate limits.",
      "Keeping location services active in Android background without background service killed by OS."
    ],
    results: [
      { label: "Driver Battery Savings", value: "+40%" },
      { label: "GPS Update Interval", value: "3 Secs" },
      { label: "Order Fulfilled Rate", value: "98.5%" }
    ],
    githubUrl: "https://github.com/umairwaheed/flutter-food-delivery-ecosystem",
    demoUrl: "https://food-delivery.umairwaheed.dev",
    interactiveType: "generic"
  },
  {
    id: "doctor_appointment_platform",
    title: "Telemedicine & Doctor Platform",
    subtitle: "Patient Consultation Booking, HD Video Calls & Digital Prescriptions",
    category: "Healthcare & Mobile",
    coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    tags: ["Flutter", "Agora RTC", "Firebase", "PDF Engine", "REST API", "Stripe"],
    problem: "Patients face friction finding specialized doctors, booking verified time slots, and securing medical records remotely.",
    solution: "Architected a full healthcare consultation app equipped with real-time doctor slot booking, in-app encrypted HD video calls, instant digital prescription generation, and health record storage.",
    architecture: "Clean Architecture modular structure integrating Agora WebRTC SDK for video channels and PDF compilation engine generating downloadable medical prescriptions.",
    keyFeatures: [
      "Specialty-based Doctor Search & Verified Reviews",
      "Real-Time Slot Calendar Booking Engine",
      "In-App HD Video Consultation UI with Mic/Cam Controls",
      "Automated Digital Prescription PDF Generator",
      "Patient Medical History & Diagnostic Report Uploads"
    ],
    technicalChallenges: [
      "Ensuring seamless video call connection quality under low-bandwidth 3G mobile conditions.",
      "Structuring encrypted PDF document generation directly on native mobile storage."
    ],
    results: [
      { label: "Video Call Success", value: "99.8%" },
      { label: "PDF Generation Time", value: "<400ms" },
      { label: "Appointment Booking Friction", value: "-60%" }
    ],
    githubUrl: "https://github.com/umairwaheed/telemedicine-flutter-agora",
    demoUrl: "https://doctor-app.umairwaheed.dev",
    interactiveType: "generic"
  },
  {
    id: "expense_management",
    title: "Wealth & Expense Analytics Platform",
    subtitle: "Zero-Cloud Private Personal Finance Tracker with Visual Analytics",
    category: "Finance & Utility",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    tags: ["Flutter", "FL Chart", "Hive DB", "Biometrics", "PDF Export", "SQLite"],
    problem: "Privacy-conscious financial users dis-like sending sensitive bank and expense details to third-party cloud servers.",
    solution: "Built a 100% local, zero-cloud expense management application with encrypted local storage (Hive & SQLite), biometric authentication (Face ID / Fingerprint), and interactive pie/line analytical charts.",
    architecture: "BLoC pattern managing reactive local database streams, background monthly budget calculation isolates, and custom vector chart view models.",
    keyFeatures: [
      "Interactive Category Expense Breakdown Charts",
      "Monthly Budget Threshold Alerts & Progress Bars",
      "Biometric Passkey Authentication (Fingerprint / Face ID)",
      "Multi-Currency Support with Instant Conversion",
      "One-Tap CSV & PDF Monthly Financial Statement Export"
    ],
    technicalChallenges: [
      "Calculating complex date-range financial aggregations smoothly without freezing UI frame rates.",
      "Ensuring cross-platform local biometric authentication reliability across diverse Android hardware."
    ],
    results: [
      { label: "Data Privacy", value: "100% Local" },
      { label: "Chart Render Speed", value: "60 FPS" },
      { label: "Report Generation", value: "<250ms" }
    ],
    githubUrl: "https://github.com/umairwaheed/flutter-wealth-analytics",
    demoUrl: "https://expense-app.umairwaheed.dev",
    interactiveType: "generic"
  }
];

export const educationData: Education[] = [
  {
    degree: "Bachelor of Science in Software Engineering",
    institution: "University of Haripur",
    location: "Haripur, Khyber Pakhtunkhwa, Pakistan",
    period: "2021 – 2025",
    distinction: "Best Thesis Award — Smart Home Automation System using Flutter, ESP32, and MQTT",
    coursework: [
      "Mobile Application Development",
      "Object-Oriented Programming (OOP)",
      "Database Systems & SQL",
      "Software Engineering Principles",
      "Computer Networks & Protocols",
      "IoT Systems Architecture",
      "Agile Software Methodologies"
    ]
  }
];

export const certificationsData: Certification[] = [
  {
    title: "Cybersecurity Specialization",
    issuer: "Coursera",
    year: "2024",
    description: "In-depth training on network security principles, threat mitigation strategies, digital encryption standards, and identity & access management protocols."
  },
  {
    title: "Virtual Assistant Professional",
    issuer: "Enablers (EVS)",
    year: "2024",
    description: "Professional certification in e-commerce catalog management, inventory analytics, customer relation management, and administrative operational workflows."
  }
];
