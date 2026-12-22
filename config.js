/* ==========================================================
   EDIT ONLY THIS FILE to update your portfolio content.
   index.html reads everything from the CONFIG object below.
   ========================================================== */
const CONFIG = {
  name: "Ayush Pandey",
  role: "Full-Stack .NET Developer",
  tagline:
    "I build secure, scalable backend applications with C# and ASP.NET Core, and add practical AI features to them.",

  contact: {
    email: "aypandey13@gmail.com",
    phone: "+91-7415982583",
    location: "India",
    address: "", // optional: leave empty to hide
    linkedin: "https://linkedin.com/in/ayush-pandey13",
    github: "", // e.g. "https://github.com/aypandey13"
    resumeUrl: "Ayush-Pandey-Resume.pdf", // PDF must sit next to index.html, or leave "" to hide
  },

  // Visitor analytics. Fill in ONE of these, leave the other empty.
  analytics: {
    goatcounter: "", // your GoatCounter code, e.g. "ayush" (from ayush.goatcounter.com)
    googleAnalyticsId: "", // e.g. "G-XXXXXXXXXX"
  },

  about: [
    "I'm a full-stack .NET developer specializing in C#, ASP.NET Core and RESTful API development. I build secure, scalable backend applications and data-driven solutions on PostgreSQL, MySQL and SQL Server.",
    "I'm also comfortable on the frontend with JavaScript and React. My day-to-day work covers JWT authentication, role-based authorization, background services, AI integrations, database optimization and CI/CD automation. I enjoy building end-to-end applications with maintainable architecture and reliable performance.",
  ],

  experience: [
    {
      title: "Software Engineer",
      company: "AveryBit Solutions Pvt. Ltd.",
      period: "Dec 2025 – Present",
      points: [
        "Developed and maintained 100+ REST APIs with ASP.NET Core, PostgreSQL and MySQL across 10+ application modules.",
        "Implemented JWT authentication and claims-based RBAC to manage secure access across 3 user roles.",
        "Designed backend applications with a three-tier architecture, separating Controller, Service and Repository layers.",
        "Integrated OpenAI and Gemini APIs to deliver 2 AI-powered application features and workflows.",
        "Optimized PostgreSQL and MySQL queries to improve database performance and reduce execution time.",
        "Deployed and maintained 2–3 applications on VPS and Linux servers, configuring Nginx and application environments.",
      ],
    },
    {
      title: "Intern",
      company: "Badkul Technology Pvt. Ltd.",
      period: "Sep 2025",
      points: [
        "Developed 15 REST API endpoints with Spring Boot for trip management across Planned, Ongoing and Completed states.",
        "Implemented Spring Data JPA repositories for trip record management and database operations.",
      ],
    },
    {
      title: "VCS Associate",
      company: "Amazon",
      period: "Jul 2022 – Apr 2023",
      points: [
        "Supported Primary and Specialty teams across 3 countries (India, France and the UK) through voice and chat.",
      ],
    },
  ],

  projects: [
    {
      name: "Amplica",
      summary: "A project and employee management tool.",
      stack: ["C#", "ASP.NET Core", "PostgreSQL", "Firebase", "MailKit"],
      points: [
        "Scalable REST APIs with caching and structured logging.",
        "JWT authentication with claims-based RBAC and scheduling through .NET background services.",
        "Notification and reporting systems using Firebase, MailKit and Excel exports.",
      ],
      link: "",
    },
    {
      name: "Jaydii AI",
      summary: "An AI health and chatbot platform.",
      stack: ["C#", "ASP.NET Core", "SQL Server", "Firebase"],
      points: [
        "Backend systems processing real-time health data for 1K+ users and AI-powered chatbot workflows.",
        "Clinical trial modules, participant lifecycle management, automated data pipelines and analytics APIs.",
        "JSON-based data handling that reduced processing overhead by 30%.",
      ],
      link: "",
    },
    {
      name: "Tigerstop",
      summary: "An AI-powered cutlist parser.",
      stack: ["C#", "ASP.NET Core", "PostgreSQL", "OCR", "OpenAI Vision", "Docker"],
      points: [
        "AI-driven document pipeline using OCR and the OpenAI Vision API for automated cutlist extraction.",
        "Custom parsing engine with background job processing, PostgreSQL and webhook integrations.",
        "Backend APIs deployed on Linux with Docker, logging and secure configuration.",
      ],
      link: "",
    },
  ],

  skills: [
    { group: "Languages", items: ["C#", "Java", "JavaScript", "SQL"] },
    { group: "Backend", items: ["ASP.NET Core", "Web API", "Spring Boot", "REST APIs", "Three-Tier Architecture", "Background Services", "Caching"] },
    { group: "Frontend", items: ["React.js", "JavaScript", "Vite", "HTML", "CSS"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "SQL Server"] },
    { group: "Security", items: ["JWT Authentication", "Claims-Based Authorization", "RBAC"] },
    { group: "CI/CD & Deploy", items: ["GitHub Actions", "GitLab CI/CD", "Docker", "Linux", "Nginx"] },
    { group: "Tools", items: ["Git", "GitHub", "Postman"] },
    { group: "Additional", items: ["Structured Logging", "Database Optimization", "AI API Integration", "OCR Pipelines"] },
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      school: "Jabalpur Engineering College, Jabalpur, MP",
      period: "Aug 2023 – May 2025",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Rabindranath Tagore University, Bhopal, MP",
      period: "Aug 2019 – May 2022",
    },
  ],
};
