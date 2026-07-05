// ============================================================
// portfolioData.js — Centralized configuration for Sampada Agutale's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Sampada Agutale",
  firstName: "Sampada",
  brandName: "Sampada Agutale",
  title: "Software Engineer",
  location: "Nagpur, India",
  phone: "+91 9322830852",
  emails: {
    primary: "24sampadaagutale24@gmail.com",
    secondary: "24sampadaagutale24@gmail.com",
  },
  summary:
    "Software Engineer focused on building scalable web applications, integrating intelligent AI models, and developing full-stack IoT solutions. By combining robust backend development with real-time data automation, I design end-to-end applications that solve complex, real-world problems.",
  resumeUrl: "/Sampada_Agutale_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/sampadaagutale",
  linkedin: "https://www.linkedin.com/in/sampadaagutale",
};

export const heroContent = {
  greeting: "Hi, I'm Sampada Agutale",
  titleHighlight: "Software Engineer",
  subtitle:
    "I build scalable web applications, integrate intelligent AI models, and engineer full-stack IoT solutions — bridging digital intelligence with physical systems.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:24sampadaagutale24@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Sampada,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Sampada_Agutale_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `I am a <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Software Engineer</span> focused on building scalable web applications, integrating intelligent AI models, and developing full-stack IoT solutions. By combining robust backend development with real-time data automation, I design end-to-end applications that solve complex, real-world problems. From engineering edge inference pipelines to optimizing cloud telemetry systems, I thrive on writing clean, impactful code. Let's build software that bridges digital intelligence with physical systems.`,
  techStack: ["ESP32", "LoRaWAN", "ThingsBoard"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world systems",
  description:
    "I follow a structured, hardware-aware, and highly technical approach to turn sensor data, AI models, and APIs into robust end-to-end applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding the field constraints, data sources, and communication requirements to lay a rock-solid foundation for the system.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting system architecture, edge pipelines, and dashboard wireframes that guarantee reliable telemetry and an intuitive operator experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building firmware on ESP32, Node-RED flows, ThingsBoard rule chains, and Edge AI models with YOLOv5/MobileNetv3 via TensorFlow Lite.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, false-alarm reduction, and seamless deployment over LoRaWAN gateways, followed by ongoing monitoring and tuning.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "HTML", level: 92 },
        { name: "CSS", level: 88 },
        { name: "SQL", level: 82 },
      ],
    },
    {
      title: "Frameworks & Web",
      skills: [
        { name: "React.js", level: 85 },
        { name: "Node.js", level: 82 },
        { name: "MongoDB", level: 80 },
        { name: "TypeScript", level: 70 },
      ],
    },
    {
      title: "IoT Platforms & Protocols",
      skills: [
        { name: "ThingsBoard", level: 90 },
        { name: "Node-RED", level: 88 },
        { name: "MQTT", level: 92 },
        { name: "AWS IoT Core", level: 78 },
      ],
    },
    {
      title: "Embedded & Hardware",
      skills: [
        { name: "ESP32", level: 88 },
        { name: "Raspberry Pi", level: 82 },
        { name: "LoRaWAN", level: 85 },
        { name: "Arduino IDE", level: 85 },
      ],
    },
    {
      title: "Edge AI & ML",
      skills: [
        { name: "OpenCV", level: 88 },
        { name: "YOLOv5", level: 82 },
        { name: "MobileNetv3", level: 78 },
        { name: "TensorFlow Lite", level: 80 },
      ],
    },
    {
      title: "Tools & Analytics",
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "VS Code", level: 92 },
        { name: "Tableau", level: 78 },
        { name: "Power BI", level: 78 },
      ],
    },
  ],
};

export const contentCreation = {
  badge: "Personal Pursuits",
  heading: "Personal Pursuits & Creative Outlets",
  description: "Beyond software engineering, I channel my problem-solving energy into structured lifestyle creation, creative culinary chemistry, and digital publishing.",
  categories: [
    {
      title: "Artisanal Baking",
      description: "Exploring the science of pastry mechanics, flavor profiling, and precise temperature manipulation. Blending technical accuracy with creative design to engineer distinct culinary presentations.",
      stats: "Creative Chemistry",
      icon: "🥐",
    },
    {
      title: "Digital Publishing & Archival Writing",
      description: "Curating a multi-niche digital publication focusing on intersections of travel documentation, technical growth, structural physical fitness, and holistic wellness ecosystems.",
      stats: "Lifestyle & Tech Insights",
      icon: "📚",
    },
  ],
};

export const leadershipList = [
  {
    title: "Project Team Lead — AI-Powered Wildlife Detection System",
    description: "Led a multi-disciplinary team building an AI-based detection system for real-time threat monitoring, coordinating dataset curation, model training, and edge inference validation.",
    role: "Team Lead",
    badge: "Leadership",
  },
  {
    title: "Software Development Intern — SenseLive Technologies, Nagpur",
    description: "Completed a 6-month internship developing real-time monitoring dashboards, backend automation flows, and telemetry pipelines for industrial IoT systems serving leading enterprises.",
    role: "Software Development Intern",
    badge: "Industry",
  },
  {
    title: "Project Progress Seminar — DIC Department, GHRCE",
    description: "Presented the wildlife detection system at the Project Progress Seminar under the guidance of Prof. Komal Kumbhare, Assistant Professor DIC.",
    role: "Presenter",
    badge: "Academic",
  },
];

export const internshipsList = [
  {
    organization: "SenseLive Technologies, Nagpur",
    role: "Software Development Intern",
    duration: "Dec 2025 - Jun 2026 (6 Months)",
    skills: ["Backend Automation Flows", "Telemetry Calculation & Scaling", "Threshold Optimization Scripts", "False-Alarm Elimination", "API Integration"],
    tech: ["Node-RED", "ThingsBoard IoT Platform", "MQTT Protocol", "HTML", "CSS", "JavaScript", "SQL"],
  },
  {
    organization: "Lybronix Technologies, Nagpur",
    role: "Software Engineering Intern",
    duration: "Oct 2025 - Nov 2025 (1 Month)",
    skills: ["Industry Exposure", "Software Testing", "Frontend Modularization", "Responsive UI", "Cross-Functional Collaboration"],
    tech: ["HTML", "CSS", "JavaScript", "Frontend Modularization"],
  },
];

export const projects = [
  {
    id: "wildlife-detection",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "AI-Powered Wildlife Detection System",
    description:
      "A Python + OpenCV computer-vision system for real-time threat detection, achieving up to 95% detection accuracy. The work centres on dataset curation and rigorous image preprocessing — denoising, contrast tuning, and brightness normalisation — to harden the model against challenging field conditions. Edge inference runs on lightweight deep learning models, YOLOv5 and MobileNetv3, deployed via TensorFlow Lite for low-latency on-device prediction. An automated alert pipeline handles event monitoring, dashboard integration, and response tracking; an asynchronous LoRaWAN notification layer with a buzzer simply delivers community-facing alerts at the tail of the pipeline.",
    techTags: [
      "Python",
      "OpenCV",
      "YOLOv5",
      "MobileNetv3",
      "TensorFlow Lite",
      "Google Colab",
      "LoRaWAN",
    ],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "solar-analytics-console",
    number: "02",
    badge: null,
    title: "Industrial Solar Analytics & Generation Console",
    description:
      "A real-time and cloud-connected solar monitoring console that collects, processes, and visualises solar generation data — energy generation, power output, voltage, and system performance — through interactive dashboards. Node-RED flows and ThingsBoard telemetry pipelines handle data acquisition and alerting, while AWS IoT Core, AWS Lambda, and DynamoDB power a cloud analytics layer for fault detection, predictive maintenance, and remote performance insights.",
    techTags: [
      "ThingsBoard",
      "Node-RED",
      "MQTT",
      "AWS IoT Core",
      "AWS Lambda",
      "DynamoDB",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "water-lifecycle-dashboard",
    number: "03",
    badge: null,
    title: "Full-Stack Industrial Water Lifecycle Dashboard",
    description:
      "A full-stack industrial water lifecycle monitoring dashboard that tracks water flow, consumption, and quality telemetry across distributed plant nodes. Built with a React frontend, Node.js APIs, and MongoDB storage, it ingests telemetry through MQTT and visualises lifecycle analytics, leak alerts, and usage reporting — enabling proactive maintenance and efficient resource planning.",
    techTags: [
      "React.js",
      "Node.js",
      "MongoDB",
      "ThingsBoard",
      "Node-RED",
      "MQTT",
      "REST API",
    ],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "thermal-monitoring-console",
    number: "04",
    badge: null,
    title: "Real-Time Thermal Monitoring & Sensor Analytics Console",
    description:
      "A real-time thermal and sensor analytics console for industrial equipment health monitoring. ESP32 nodes stream temperature and electrical sensor readings over MQTT into Node-RED and ThingsBoard, where rule chains apply threshold logic and stability checks to eliminate false alarms. Custom dashboards surface live thermal trends, anomaly flags, and historical analytics for predictive maintenance.",
    techTags: [
      "ESP32",
      "Node-RED",
      "ThingsBoard",
      "MQTT",
      "IoT Gateway",
      "Sensor Analytics",
      "SQL",
    ],
    links: {
      github: "#",
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Certificate of Business Ethics",
      issuer: "NPTEL 2026",
      icon: "📜",
    },
    {
      name: "Mathematical Foundation of Machine Learning",
      issuer: "Udemy",
      icon: "🧮",
    },
    {
      name: "Google Cloud Gen AI Certificate",
      issuer: "Google Cloud",
      icon: "☁️",
    },
  ],
  viewAllUrl: "#",
};

export const education = {
  degree: "B.Tech — Computer Science & Engineering (Internet of Things)",
  institution: "G.H. Raisoni College of Engineering, Nagpur",
  cgpa: "8.0",
  graduation: "Jun 2026",
  twelfth: "12th Science",
  tenth: "10th",
};

export const footerContent = {
  taglines: [
    "Software Engineering",
    "Web Apps · AI · Full-Stack IoT",
    "Real-Time Monitoring Systems",
  ],
  credential: "B.Tech CSE (IoT) · GHRCE Nagpur",
  copyright: `© ${new Date().getFullYear()} Sampada Agutale | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Led multi-disciplinary teams on the AI-powered wildlife detection system, coordinating dataset, model, and validation tracks." },
  { name: "Problem Solving", icon: "🧩", desc: "Designed threshold optimization and stability scripts to eliminate false data alarms across industrial dashboards." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborated across frontend, backend, and analytics tracks at SenseLive and Lybronix." },
  { name: "Communication", icon: "💬", desc: "Presented project progress seminars and coordinated with industry and academic guides." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new IoT platforms, edge frameworks, and cloud analytics pipelines." },
  { name: "Creativity", icon: "🎨", desc: "Blending culinary chemistry and digital publishing with software structure to build premium experiences." },
  { name: "Attention to Detail", icon: "🔍", desc: "Validated telemetry payloads, scaling factors, and alarm stability logic for industrial systems." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, internship deliverables, and project deadlines." },
];