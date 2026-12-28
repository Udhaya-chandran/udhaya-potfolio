export interface NavItem {
  label: string;
  href: string;
}

export interface ExternalLinkItem {
  label: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  industry?: string;
  location?: string;
  period: string;
  isCurrent?: boolean;
  description: string;
  bullets?: string[];
  technologies?: string[];
  links?: ExternalLinkItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  domain: string;
  period?: string;
  summary: string;
  overview: string;
  role: string;
  technologies: string[];
  features: string[];
  links?: ExternalLinkItem[];
  image?: string;
  secondaryImage?: string;
  imageType?: "logo" | "screenshot";
  mockupVariant:
    | "idtr"
    | "tricetrack"
    | "dam"
    | "bnc-consumer"
    | "bnc-support"
    | "roadbuddy"
    | "geetha"
    | "kms"
    | "ucbyte";
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const SITE_CONFIG = {
  name: "Udhayachandran B",
  shortName: "Udhayachandran. B",
  title: "Udhayachandran B | Full Stack & Mobile Software Engineer",
  description:
    "Portfolio of Udhayachandran B, Software Engineer with 3 years of experience building responsive web, mobile, and full-stack applications using JavaScript, TypeScript, React, Next.js, Ionic Angular, Flutter, Node.js, and MySQL.",
  url: "https://udhayachandran.dev",
  resumePath: "/Udhayachandran_B_Resume.pdf",
  resumeFileName: "Udhayachandran_B_Resume.pdf",
};

export const PERSONAL_INFO = {
  greeting: "HELLO, I'M",
  name: "Udhayachandran. B",
  role: "Software Engineer — Full Stack & Mobile",
  headline: "Building responsive, user-friendly applications across web and mobile.",
  supportingText:
    "Software Engineer with 3 years of experience developing web, mobile, and full-stack applications using JavaScript, TypeScript, React, Next.js, Ionic Angular, Flutter, RESTful APIs, Node.js, and MySQL.",
  availability: "Open to relocate · Open to new opportunities",
  location: "Coimbatore, India (Open to relocate)",
  phone: "+91 9976156907",
  email: "udhayachandranbalamurugan@gmail.com",
  github: "https://github.com/Udhaya-chandran",
  linkedin: "https://www.linkedin.com/in/udhayachandran-balamurugan-26060b255",
  ucbyte: "https://uc-byte.vercel.app/",
  summary:
    "Software Engineer with 3 years of experience designing, developing, and maintaining responsive web, mobile, and full-stack applications for enterprise, government, and corporate clients. Experienced in translating business requirements into clean, reusable UI components, integrating RESTful APIs with Node.js, Express.js, and MySQL/Sequelize, and collaborating with cross-functional teams.",
  objective:
    "Strong foundation in OOP, Software Development Life Cycle (SDLC), Agile methodologies, debugging, and performance optimization. Focused on writing clean, maintainable code and delivering intuitive user experiences in collaborative engineering teams.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: "3 Years Full-Stack & Mobile",
    description:
      "Designing, developing, and maintaining responsive web and cross-platform applications for enterprise and corporate clients.",
  },
  {
    title: "Responsive UI & Components",
    description:
      "Building user-friendly interfaces and reusable UI components with HTML, CSS, JavaScript, TypeScript, React, Next.js, Ionic Angular, and Flutter.",
  },
  {
    title: "RESTful API & SQL Integration",
    description:
      "Integrating applications with server-side logic, JWT authentication, Node.js, Express.js, MySQL, and Sequelize ORM.",
  },
  {
    title: "Business & B2B Workflows",
    description:
      "Translating business requirements into technical specifications for Wholesale B2B, onboarding, and enterprise operations tools.",
  },
  {
    title: "Clean & Maintainable Code",
    description:
      "Applying Clean Architecture, MVC, MVVM, and OOP principles for modular, scalable, and high-performance software.",
  },
  {
    title: "Agile, Testing & Collaboration",
    description:
      "Working in Agile/SDLC environments with cross-functional teams and stakeholders, focused on debugging and continuous UI improvement.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "trice-technologies",
    company: "Trice Technologies Pvt Ltd",
    role: "Mobile Application Developer",
    location: "Kerala, India",
    period: "07/2025 – Present",
    isCurrent: true,
    description:
      "Trice Technologies develops enterprise mobile and web applications for government and corporate clients.",
    bullets: [
      "Built end-to-end Flutter applications for internal enterprise and government usage.",
      "Developed projects such as Waste Management System, Wholesale B2B System, Drug Abuse Monitoring App, and Training Management System.",
      "Implemented REST API integration, Clean Architecture, form validations, secure login, and FCM push notifications.",
      "Integrated Firebase, Razorpay, geolocation, and dashboard analytics.",
      "Improved app performance, modularity, and created reusable widget components.",
    ],
    technologies: [
      "Flutter SDK",
      "Dart",
      "REST APIs",
      "Riverpod",
      "Clean Architecture",
      "Firebase",
    ],
  },
  {
    id: "bnc-motors",
    company: "BNC Motors Pvt Ltd",
    role: "Mobile Application Developer",
    industry: "EV Manufacturing",
    location: "Coimbatore, India",
    period: "01/2024 – 07/2025",
    isCurrent: false,
    description:
      "BNC Motors is an EV manufacturing company building mobile apps for customers and internal service teams.",
    bullets: [
      "Developed Android & iOS applications using Flutter and Ionic Angular.",
      "Built consumer and support apps for vehicle tracking, service booking, and device configuration.",
      "Worked on Bluetooth connectivity, Razorpay integration, backend APIs, and UI improvements.",
      "Implemented real-time data synchronization and third-party API integration.",
      "Performed debugging, optimization, and cross-team collaboration for features.",
    ],
    technologies: [
      "Flutter SDK",
      "Ionic Angular",
      "Bluetooth",
      "Razorpay",
      "REST APIs",
    ],
  },
  {
    id: "freelance-projects",
    company: "Freelance Projects",
    role: "Independent Client Projects",
    location: "Coimbatore, India",
    period: "01/2026 – Present",
    isCurrent: true,
    description:
      "Developing and maintaining client websites, mobile applications, and workflow automations based on business requirements.",
    bullets: [
      "Worked on RoadBuddy Web and Mobile Application and RB Partner Mobile Application, contributing to marketplace workflows and application development.",
      "Designed and developed corporate websites for Geetha Systems and KMS Innovtech.",
      "Integrated REST APIs, implemented responsive UI components, and developed reusable application features.",
      "Handled project requirements, technical implementation, deployment, client communication, and ongoing improvements.",
      "Explored workflow automation using n8n and WhatsApp integrations to streamline business operations.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "REST APIs",
      "Firebase",
      "MySQL",
      "n8n",
    ],
    links: [
      { label: "UCByte Portfolio", url: "https://uc-byte.vercel.app/" },
      { label: "RoadBuddy", url: "https://www.roadbuddy.co.in/" },
      { label: "Geetha Systems", url: "https://www.geethasystems.co.in/" },
      { label: "KMS Innovtech", url: "https://www.kmsinnovtech.com/" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "idtr-kerala",
    number: "01",
    title: "IDTR Kerala",
    subtitle: "Motor Vehicle Training & Onboarding System",
    domain: "Government / Institutional",
    period: "12/2025 – 05/2026",
    summary:
      "A mobile application developed for the Institute of Driver Training and Research (IDTR) Kerala to digitize driver registration and training workflows.",
    overview:
      "Built for the Institute of Driver Training and Research (IDTR) Kerala to modernize student registration, document verification, slot scheduling, and certificate access in a unified mobile experience.",
    role: "Flutter Mobile Application Developer — built end-to-end onboarding modules, payment and QR workflows, PDF certificate viewing, and live REST API synchronization.",
    technologies: [
      "Flutter",
      "Dart",
      "REST APIs",
      "Razorpay / Payments",
      "QR Verification",
      "PDF Viewer",
    ],
    features: [
      "Multi-part course registration forms, document uploads, and dynamic class/exam slot booking",
      "Secure payment processing and QR-code scan verifications",
      "High-fidelity PDF viewers for downloading training certificates and public notices",
      "Live training slot capacities and student enrollment logs synced via REST APIs",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.idtrkerala.motorvehicle_app&pcampaignid=web_share",
      },
    ],
    image: "/projects/idtr-logo.png",
    imageType: "logo",
    mockupVariant: "idtr",
  },
  {
    id: "tricetrack",
    number: "02",
    title: "TriceTrack",
    subtitle: "Route & Sales Management System",
    domain: "Enterprise Field Ops",
    period: "01/2026 – Present",
    summary:
      "A multi-role mobile application used by admins and salespersons to schedule routes, track visits, and monitor field performance.",
    overview:
      "TriceTrack streamlines field sales operations by connecting salespersons and administrators with real-time GPS attendance, route logging, and team performance visibility.",
    role: "Flutter Developer — implemented GPS & Google Maps route tracking, admin analytics dashboards, JWT-secured APIs, and FCM background protocols.",
    technologies: [
      "Flutter",
      "Dart",
      "Google Maps",
      "GPS",
      "JWT Auth",
      "Firebase Cloud Messaging",
    ],
    features: [
      "High-accuracy GPS attendance marking and real-time route logging using Google Maps",
      "Administrative dashboards and reports for salesperson permissions and daily activity logs",
      "Team performance metrics and visit tracking across scheduled routes",
      "Secure JWT-based API communication and background force-logout protocols via FCM",
    ],
    mockupVariant: "tricetrack",
  },
  {
    id: "drug-abuse-monitoring",
    number: "03",
    title: "Drug Abuse Monitoring (DAM)",
    subtitle: "Confidential Reporting Application",
    domain: "Public Safety / Education",
    period: "11/2025 – Present",
    summary:
      "A confidential reporting application to prevent and monitor illegal activities in schools and colleges.",
    overview:
      "DAM provides a safe, low-friction reporting channel for educational institutions while giving authorized personnel structured tools to act on submitted reports.",
    role: "Flutter Developer — designed the minimal reporting UI, anonymous submission flow, and secure backend communication.",
    technologies: ["Flutter", "Dart", "REST APIs", "Clean Architecture"],
    features: [
      "Anonymous report submission with a clean, minimal user interface",
      "Secure backend communication for confidential incident data",
      "Authority workflows to initiate counseling and follow-up actions",
      "Structured status tracking for institutional monitoring",
    ],
    mockupVariant: "dam",
  },
  {
    id: "bnc-consumer-app",
    number: "04",
    title: "BNC Consumer App",
    subtitle: "EV Tracking & Service Management",
    domain: "Electric Vehicles",
    period: "01/2024 – 07/2025",
    summary:
      "A customer-facing app for electric vehicle tracking, battery swapping workflows, and service management.",
    overview:
      "Built for BNC Motors EV owners to monitor vehicle location, review daily trips, manage battery swaps, book service appointments, and complete payments seamlessly.",
    role: "Mobile Application Developer — developed live tracking views, battery swap & service booking flows, and Razorpay payment integration.",
    technologies: [
      "Flutter",
      "Dart",
      "GPS Tracking",
      "Razorpay",
      "REST APIs",
    ],
    features: [
      "Live electric vehicle tracking and daily trip visibility for riders",
      "Battery swapping workflows and integrated Razorpay payments",
      "Vehicle service booking and appointment management",
      "In-app customer complaint submission and status tracking",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.org.bnc&pcampaignid=web_share",
      },
    ],
    image: "/projects/bnc-logo.png",
    imageType: "logo",
    mockupVariant: "bnc-consumer",
  },
  {
    id: "bnc-support-app",
    number: "05",
    title: "BNC Support App",
    subtitle: "Internal EV Diagnostics & Service Tool",
    domain: "EV Diagnostics",
    period: "01/2024 – 07/2025",
    summary:
      "An internal application for service engineers to monitor device status, inspect battery alerts, and configure EV hardware via Bluetooth.",
    overview:
      "Empowers BNC Motors field and service engineers with direct Bluetooth diagnostics, live alert visibility, and hardware configuration tools.",
    role: "Mobile Application Developer — implemented Bluetooth device configuration, diagnostic alert views, and vehicle parameter controls.",
    technologies: [
      "Flutter",
      "Ionic Angular",
      "Bluetooth",
      "REST APIs",
    ],
    features: [
      "Real-time visibility of customer complaints and battery alerts",
      "Bluetooth device configuration for connected EV hardware",
      "Speedometer value updates and vehicle mode toggling",
      "Cross-team diagnostic workflows for internal service engineers",
    ],
    image: "/projects/bnc-logo.png",
    imageType: "logo",
    mockupVariant: "bnc-support",
  },
  {
    id: "roadbuddy",
    number: "06",
    title: "RoadBuddy & RB Partner",
    subtitle: "Mobility & Marketplace Platform",
    domain: "Mobility / Freelance",
    period: "01/2026 – Present",
    summary:
      "A mobility platform featuring RoadBuddy Web & Mobile Application and RB Partner Mobile Application for marketplace workflows.",
    overview:
      "RoadBuddy connects customers and service partners across web and mobile applications, combining real-time location services, marketplace workflows, and structured backend persistence.",
    role: "Full-Stack Mobile & Web Developer — contributed to RoadBuddy Web/Mobile and RB Partner Mobile apps, REST APIs, and responsive UI components.",
    technologies: [
      "Flutter",
      "Dart",
      "Next.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Google Maps",
      "GPS",
    ],
    features: [
      "Customer-facing RoadBuddy Web & Mobile app alongside RB Partner app",
      "Marketplace workflows and real-time GPS / Google Maps integration",
      "REST APIs backed by Node.js, Express.js, and MySQL",
      "Responsive UI components and reusable application features",
    ],
    links: [
      { label: "Live Website", url: "https://www.roadbuddy.co.in/" },
      {
        label: "RoadBuddy App",
        url: "https://play.google.com/store/apps/details?id=com.roadbuddy.mech.road_buddy&pcampaignid=web_share",
      },
      {
        label: "RBpartner App",
        url: "https://play.google.com/store/apps/details?id=com.roadbuddy.partner&pcampaignid=web_share",
      },
    ],
    image: "/projects/roadbuddy-logo.png",
    secondaryImage: "/projects/rb-partner-logo.png",
    imageType: "logo",
    mockupVariant: "roadbuddy",
  },
  {
    id: "geetha-systems",
    number: "07",
    title: "Geetha Systems",
    subtitle: "Industrial Web Platform & Product Catalog",
    domain: "Corporate Web / Freelance",
    period: "01/2026 – Present",
    summary:
      "Corporate platform and product showcase for an ISO-certified industrial wire harness manufacturer in Coimbatore, serving automotive and industrial OEMs.",
    overview:
      "Engineered a responsive web platform and industrial catalog for Geetha Systems to present automotive wire harnesses, machinery assemblies, and OEM electrical solutions with interactive RFQ workflows.",
    role: "Full-Stack Web Developer — designed, built, and deployed the responsive Next.js web application and inquiry workflows.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: [
      "Responsive product catalog for automotive wire harnesses and OEM assemblies",
      "Interactive RFQ and client inquiry workflows",
      "SEO-structured architecture and fast static/edge delivery",
      "Clean, accessible UI built with React, Next.js, and Tailwind CSS",
    ],
    links: [{ label: "Live Website", url: "https://www.geethasystems.co.in/" }],
    image: "/projects/geetha-preview.png",
    imageType: "screenshot",
    mockupVariant: "geetha",
  },
  {
    id: "kms-innovtech",
    number: "08",
    title: "KMS Innovtech",
    subtitle: "EdTech Learning & Course Platform",
    domain: "EdTech Web / Freelance",
    period: "01/2026 – Present",
    summary:
      "Responsive learning platform for an engineering training institute offering project-based courses in Embedded Systems, IoT, and VLSI.",
    overview:
      "Architected a responsive web platform for KMS Innovtech in Trichy, presenting technical curriculums in Embedded Systems, IoT, VLSI, and core engineering with streamlined student inquiry capture.",
    role: "Full-Stack Web Developer — implemented the responsive front-end, course catalog views, REST API inquiry integration, and deployment.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "REST APIs"],
    features: [
      "Structured course catalog for Embedded Systems, IoT, and VLSI programs",
      "Streamlined student inquiry capture and REST API integration",
      "Mobile-first responsive layout across desktop, tablet, and mobile",
      "Smooth section transitions and clean information hierarchy",
    ],
    links: [{ label: "Live Website", url: "https://www.kmsinnovtech.com/" }],
    image: "/projects/kms-preview.png",
    imageType: "screenshot",
    mockupVariant: "kms",
  },
  {
    id: "ucbyte",
    number: "09",
    title: "UC Byte",
    subtitle: "Software Development & Digital Product Studio",
    domain: "Studio Web / Freelance",
    period: "01/2026 – Present",
    summary:
      "Independent software development and digital product studio platform showcasing web, mobile, and custom business solutions built for clients.",
    overview:
      "Engineered the UC Byte studio website to present end-to-end software engineering services—spanning modern websites, cross-platform mobile apps, custom business tools, and SEO architecture—alongside live client case studies.",
    role: "Founder & Full-Stack Developer — designed, built, and deployed the Next.js studio platform, case study showcase, and client inquiry workflows.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    features: [
      "Interactive service pillars for websites, mobile apps, and custom business tools",
      "Live client case studies including Geetha Systems, KMS Innovtech, and RoadBuddy",
      "Structured 5-phase delivery workflow and client inquiry integration",
      "Responsive dark/light UI with SEO metadata and fast edge deployment",
    ],
    links: [{ label: "Live Website", url: "https://uc-byte.vercel.app/" }],
    image: "/projects/ucbyte-preview.png",
    imageType: "screenshot",
    mockupVariant: "ucbyte",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Web Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Ionic Angular",
      "Responsive UI",
    ],
  },
  {
    id: "mobile",
    title: "Cross-Platform & Mobile",
    skills: ["Flutter", "Dart", "Android", "iOS"],
  },
  {
    id: "state-architecture",
    title: "Architecture & State Management",
    skills: [
      "Clean Architecture",
      "MVC",
      "MVVM",
      "OOP",
      "Riverpod",
      "Provider",
      "Reusable Components",
    ],
  },
  {
    id: "backend-db",
    title: "Backend, APIs & Database",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "JSON",
      "JWT Authentication",
      "MySQL",
      "Sequelize ORM",
    ],
  },
  {
    id: "integrations",
    title: "Cloud & Platform Integrations",
    skills: [
      "Firebase Services",
      "Firebase Cloud Messaging (FCM)",
      "Google Maps",
      "GPS & Geolocation",
      "Bluetooth",
      "Razorpay",
      "QR Code Integration",
    ],
  },
  {
    id: "tools-practices",
    title: "Tools, Agile & Practices",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Android Studio",
      "SDLC",
      "Agile Methodology",
      "Debugging",
      "Performance Optimization",
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "SNMV College Of Arts and Science",
    period: "08/2020 – 05/2023",
    location: "Coimbatore, India",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Vigneshwar Vidhya Mandhir Matric School",
    period: "06/2019 – 05/2020",
    location: "Coimbatore, India",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Swastik Matriculation High School",
    period: "06/2017 – 05/2018",
    location: "Coimbatore, India",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Flutter Development Course",
    issuer: "GUVI",
  },
  {
    title: "Python Programming",
    issuer: "Udemy",
  },
];
