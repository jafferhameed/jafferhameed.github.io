/* Jaffer Hameed — portfolio content. Animation/presentation logic stays in script.js/styles.css. */
const heroContent = {
  nav: [
    { label: "Work", href: "#work", active: true },
    { label: "About", href: "#section-03" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#method" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Let’s Talk", href: "#contact" },
  headline: "Jaffer",
  role: ["AI & ML Engineer", "Python Developer"],
  meta: ["AI / ML", "Software", "Data"],
  notification: {
    name: "Jaffer Hameed",
    time: "now",
    lead: "AI & ML",
    message: "engineering student — building intelligent software and real-world solutions.",
  },
  section2: {
    sideLeft: ["Jaffer Hameed", "Solutions."],
    sideRight: ["Curiosity.", "Problem Solving."],
  },
  works: {
    brand: "Jaffer Hameed",
    projects: [
      {
        key: "plantinfo",
        name: "Smart Campus Plant Information",
        img: "assets/work-plantinfo.svg",
        w: 720, h: 520,
        cat: "Web · AI · IoT-ready",
        year: "Academic",
        accent: "#7fd36b",
        title: "QR-powered plant information with AI-assisted identification",
        url: "https://jafferhameed.github.io/smart-campus-botany/",
      },
      {
        key: "resqnow",
        name: "ResQnow",
        img: "assets/work-resqnow.svg",
        w: 720, h: 520,
        cat: "React · Node.js · Socket.IO · AI",
        year: "VTU Final Year · 2026",
        accent: "#ff6b4a",
        title: "Intelligent road accident detection, AI severity classification, ambulance dispatch and hospital ER coordination",
        url: "https://jafferhameed.github.io/ResQnow/",
        summary: "Full-stack emergency response platform that monitors live vehicle telemetry (GPS speed, 3-axis accelerometer, gyroscope), detects probable crashes using a 3-factor rule-based engine, classifies impact severity with an ML model, and alerts emergency contacts, nearby ambulances, and hospital ER bays in real time.",
        highlights: [
          "3-Factor Crash Detection (speed ≥ 45 km/h, impact ≥ 2.5g, sharp arrest) with a 15-second cancelable countdown alarm",
          "AI Accident Severity Classification Agent (Minor / Moderate / Severe) using Multinomial Logistic Regression with safe rule-based fallback",
          "Real-time multi-role dashboards for Driver, 108 Ambulance Dispatch, and Hospital ER Bays via Socket.IO & OpenStreetMap (Leaflet)",
          "Dual-database backend (MySQL + MongoDB) with automatic zero-config in-memory fallback and static browser demo mode",
        ],
        stack: ["React 18", "Vite 5", "Node.js", "Express 4", "Socket.IO 4", "scikit-learn", "Leaflet", "MySQL", "MongoDB"],
        note: "Academic demonstration ML model trained on a 600-sample synthetic dataset (95.0% test accuracy, 96.04% 5-fold CV) — strictly advisory for dispatch prioritization.",
      },
    ],
  },
  bigRobot: {
    labels: { left: "AI & ML Undergraduate", right: "Python · Intelligent Systems" },
    eyebrow: "( 05 · The Mind )",
    titleLines: ["I build intelligent software", "that solves real problems."],
    description: "I enjoy turning ideas into working systems — from data and models to interfaces, APIs and real-world applications.",
    hint: "Scroll to move through the ideas.",
    techIdeas: [
      {
        no: "01",
        title: "Artificial Intelligence & ML",
        description: "Building practical AI systems through data preprocessing, model development and intelligent automation.",
        tags: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "TensorFlow", "Scikit-learn"],
      },
      {
        no: "02",
        title: "Software & Application Development",
        description: "Connecting interfaces, databases, APIs, cloud tools and mobile development into usable applications.",
        tags: ["Python", "Flutter", "React", "SQL", "Firebase", "AWS"],
      },
    ],
  },
  editorial: {
    eyebrow: "( 06 · The Method )",
    statement: ["Code is my medium.", "Problem solving is my engine."],
    note: "I like understanding the problem first, then building a solution that is useful, reliable and easy to improve.",
    skills: {
      title: "I Work With",
      groups: [
        { name: "Programming", items: ["Python", "Java", "SQL", "C++"] },
        { name: "AI / ML", items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "TensorFlow", "Scikit-learn"] },
        { name: "Libraries", items: ["OpenCV", "MediaPipe", "NumPy"] },
        { name: "Web / App", items: ["HTML", "CSS", "React", "Node.js", "Flutter"] },
        { name: "Databases", items: ["MySQL", "MongoDB", "Firebase"] },
        { name: "Tools / Cloud", items: ["Git", "GitHub", "VS Code", "AWS", "Cloud Computing"] },
      ],
    },
    mindset: {
      title: "Learn → Build → Improve",
      lines: [
        "Understand the problem.",
        "Break it into workable pieces.",
        "Build, test and iterate.",
        "Keep learning from what works and what doesn’t.",
      ],
    },
    exploring: {
      title: "Certifications & Currently Exploring",
      items: [
        "Oracle Agentic AI Certified Foundations Associate — Oracle",
        "Claude Platform 101 — Anthropic",
        "Google Certified Student — Google",
        "AI-driven applications and intelligent systems",
        "Real-time location-aware software",
      ],
    },
    ending: { lines: ["Still learning.", "Still building.", "Still solving."], note: "Looking for opportunities to turn that curiosity into real-world impact." },
  },
  smallRobot: {
    eyebrow: "( 06 · Still Curious )",
    titleLines: ["Always learning", "always building."],
    description: "An AI & ML student exploring the space between intelligent systems and useful software.",
    note: "Move your cursor · it follows",
  },
  footer: {
    eyebrow: "( 07 · Contact )",
    headline: ["Let’s build", "something useful."],
    line: "Open to AI/ML, Machine Learning, Data Science and Software Development internships.",
    email: "jafferhameedx@gmail.com",
    emailLabel: "Say hello",
    phone: "+91 7019348542",
    phoneLabel: "contact me",
    columns: [
      {
        title: "Sections",
        items: [
          { label: "Hero", href: "#top" },
          { label: "About", href: "#section-03" },
          { label: "Projects", href: "#projects" },
          { label: "Skills", href: "#method" },
          { label: "Contact", href: "#contact" },
        ],
      },
      {
        title: "Focus",
        items: [
          { label: "AI & Machine Learning", href: "#think" },
          { label: "Python Development", href: "#method" },
          { label: "Data & Computer Vision", href: "#method" },
          { label: "Real-world Applications", href: "#projects" },
        ],
      },
      {
        title: "Resume",
        items: [
          { label: "View Resume", href: "assets/Jaffer_Hameed_Resume.pdf" },
        ],
      },
    ],
    social: [
      { label: "LinkedIn", href: "https://linkedin.com/in/jaffer-hameed-a61490340" },
      { label: "GitHub", href: "https://github.com/jafferhameed" },
    ],
    legal: "© 2026 Jaffer Hameed",
    note: "Built with code, curiosity and a lot of debugging.",
    backToTop: "Back to top",
  },
  about: {
    boxes: {
      who: { title: "Who I Am", sub: "AI & ML undergraduate · Python developer." },
      what: { title: "What I Do", sub: "AI · ML · Web · App · Data" },
    },
    views: {
      who: {
        eyebrow: "01 — Who I Am",
        head: "Jaffer Hameed",
        text: "Artificial Intelligence and Machine Learning undergraduate with hands-on experience in Python, machine learning, data science, deep learning, NLP, computer vision, SQL and application development.",
      },
      what: {
        eyebrow: "02 — What I Do",
        head: "Ideas Into Working Systems.",
        text: "I build AI/ML projects and applications — from data preprocessing and model development to web, mobile, database and location-aware systems.",
      },
    },
  },
};
