// ============================================
// portfolioData.js — Centralized Portfolio Data
// Edit this single file to update personal info,
// experience, projects, skills, certifications,
// and extracurriculars.
// ============================================

export const personalInfo = {
  name: "Hiteshree Chauhan",
  firstName: "Hiteshree",
  roleLine: "Software Developer | Full-Stack Developer | Open-Source Contributor",
  headlineIntro:
    "I'm a B.Tech Information Technology undergraduate at CHARUSAT (2028), passionate about problem-solving, software engineering, scalable applications and building meaningful products.",
  interests: [
    "Data Structures & Algorithms",
    "Software Engineering",
    "Full-Stack Development",
    "Backend Engineering",
    "AI / ML",
  ],
  availability: "Open to SWE Internships & Collaborations",
  email: "hiteshreechauhanit@gmail.com",
  phone: "+91 9408994097",
  location: "Bharuch / Anand, Gujarat, India",
  educationShort: "B.Tech IT, CHARUSAT (2024 – 2028)",
  github: "https://github.com/Hiteshree-Chauhan-it",
  githubUsername: "Hiteshree-Chauhan-it",
  linkedin: "https://www.linkedin.com/in/hiteshree-chauhan-144543331",
  leetcode: "https://leetcode.com/u/Hiteshree_chauhan_it/",
  leetcodeUsername: "Hiteshree_chauhan_it",
  resumeLink: "/Hiteshree_Resume.pdf",
  avatarInitials: "HC",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Activity", href: "#coding" },
];

export const moreNavLinks = [
  { label: "Certifications", href: "#certifications" },
  { label: "Beyond Code", href: "#beyond-code" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const aboutData = {
  heading: "A little bit about who I am.",
  paragraphs: [
    "I'm an Information Technology undergraduate at CHARUSAT with a strong foundation in C++, Data Structures & Algorithms, and core computer science fundamentals. I enjoy breaking down complex problems into clean, maintainable software architectures.",
    "Across my fellowship and independent engineering work, I've built full-stack applications using React.js, TypeScript, Node.js, FastAPI, Laravel, PostgreSQL, and MySQL—handling everything from role-based access control and authentication to geospatial schemas and automated document processing.",
    "Beyond product engineering, I actively contribute to open source (ranking in the top 3.1% globally in GirlScript Summer of Code 2026), study system design for scalable backends, and explore Python-based AI/ML workflows.",
  ],
  stats: [
    { value: "160+", label: "LeetCode Problems Solved" },
    { value: "7", label: "Merged Open-Source PRs" },
    { value: "Top 3.1%", label: "GSSoC Global Ranking" },
    { value: "5+", label: "National Hackathons" },
  ],
};

export const experiences = [
  {
    id: "cspit-fellow",
    organization: "CSPIT, CHARUSAT",
    role: "Undergraduate Student Fellow – Web Developer",
    period: "August 2026 – Present",
    type: "Fellowship",
    summary:
      "Architecting and shipping internal academic platforms for faculty evaluation and student internship workflows.",
    highlights: [
      "Developed a Faculty Feedback Management System using React.js, TypeScript, Laravel, and MySQL.",
      "Implemented role-based access control (RBAC) across Student, Faculty, HOD, and Super Admin roles.",
      "Integrated Laravel Sanctum authentication alongside interactive analytics dashboards.",
      "Designed relational database structures that strictly preserve student anonymity.",
      "Built an Internship Management Portal to replace manual email and Google Drive workflows.",
      "Implemented application approvals, faculty guide assignment, weekly reports, and grading workflows.",
      "Developed automated project-ID grouping logic to streamline cohort management.",
    ],
    stack: ["React.js", "TypeScript", "Laravel", "MySQL", "Laravel Sanctum", "Recharts"],
  },
  {
    id: "gssoc-2026",
    organization: "GirlScript Summer of Code 2026",
    role: "Open Source Contributor",
    period: "May 2026 – August 2026",
    type: "Open Source",
    summary:
      "Ranked #1,467 globally out of 47,951 participants (Top 3.1%) with 7 merged pull requests and 9 badges across multiple repositories.",
    highlights: [
      "Achieved Global Rank #1,467 out of 47,951 participants (Top 3.1%) with 7 merged PRs and 9 earned badges.",
      "Implemented search and filtering improvements for faster content discovery.",
      "Built progress tracking flows and interactive upvote mechanics.",
      "Developed responsive forms, UI refinements, and end-to-end feature enhancements across multiple repositories.",
    ],
    examples: [
      "Search & filtering improvements",
      "Progress tracking",
      "Upvote interactions",
      "Responsive forms",
      "UI improvements",
      "Feature development",
    ],
    githubLink: "https://github.com/Hiteshree-Chauhan-it",
    stack: ["React.js", "JavaScript", "TypeScript", "Git", "GitHub"],
  },
];

// Standalone Featured Projects
export const featuredProjects = [
  {
    id: "safarnama",
    name: "Safarnama",
    subtitle: "AI-Powered Travel Community & Trip-Planning Platform",
    description:
      "A full-stack travel community and intelligent trip-planning platform combining geospatial discovery, collaborative expense tracking, and personalized day-wise itinerary generation.",
    problemSolved:
      "Consolidates fragmented travel planning—itinerary generation, destination discovery, expense splitting, and community moderation—into a unified, scalable architecture.",
    contributions: [
      "Architected the core Node.js/Express backend alongside a decoupled FastAPI AI microservice.",
      "Designed personalized, editable day-wise travel itinerary generation workflows.",
      "Modeled PostgreSQL and PostGIS relational/geospatial schemas for destination and location-based queries.",
      "Built expense tracking, JWT + Google OAuth authentication, and community moderation workflows.",
      "Configured Docker containerization and GitHub Actions CI/CD pipelines.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "PostGIS",
      "FastAPI",
      "JWT",
      "Google OAuth",
      "Docker",
      "GitHub Actions",
    ],
    githubLink: "https://github.com/Hiteshree-Chauhan-it",
    liveLink: null,
    previewType: "safarnama",
    screenshot: null, // Add '/screenshots/safarnama.png' when available
  },
  {
    id: "ecoshield-ai",
    name: "EcoShield AI",
    subtitle: "AI-Powered ESG Assessment Platform",
    description:
      "An automated Environmental, Social, and Governance (ESG) assessment and greenwashing risk detection platform built to evaluate corporate sustainability reports.",
    problemSolved:
      "Eliminates manual auditing bottlenecks by extracting structured metrics from large sustainability PDFs and flagging inconsistencies across 17 ESG parameters.",
    contributions: [
      "Built assessment pipelines evaluating corporate disclosures across 17 ESG parameters.",
      "Implemented six specialized analysis engines for multi-dimensional sustainability scoring.",
      "Automated PDF ingestion and structured data extraction using PyMuPDF for large reports.",
      "Designed REST APIs connecting React.js analytics dashboards with FastAPI document-processing services.",
    ],
    stack: ["Python", "FastAPI", "React.js", "JavaScript", "PyMuPDF", "REST APIs"],
    githubLink: "https://github.com/Hiteshree-Chauhan-it/Ecoshield-Ai",
    liveLink: null,
    previewType: "ecoshield",
    screenshot: null, // Add '/screenshots/ecoshield.png' when available
  },
];

// Engineering Work from Fellowship
export const engineeringProjects = [
  {
    id: "faculty-feedback",
    name: "Faculty Feedback Management System",
    subtitle: "CSPIT, CHARUSAT Fellowship",
    description:
      "An institutional feedback and analytics platform engineered to collect anonymous student evaluations securely across four hierarchical academic roles.",
    problemSolved:
      "Replaces paper/spreadsheet feedback collection with an anonymous, role-scoped digital workflow and real-time department analytics.",
    highlights: [
      "Anonymity-preserving relational schema separating identity from submitted feedback",
      "Four-tier role-based access control (Student, Faculty, HOD, Super Admin)",
      "Laravel Sanctum authentication and conditional feedback validation",
      "Interactive Recharts analytics dashboards for department and faculty insights",
    ],
    stack: ["React.js", "TypeScript", "Laravel", "MySQL", "Recharts"],
    githubLink: null,
    liveLink: null,
    previewType: "feedback",
    screenshot: null,
  },
  {
    id: "internship-portal",
    name: "Internship Management Portal",
    subtitle: "CSPIT, CHARUSAT Fellowship",
    description:
      "An end-to-end academic internship portal that digitizes student applications, faculty guide allocation, weekly progress reporting, and grading.",
    problemSolved:
      "Replaces scattered email threads and manual Google Drive folders with structured approval pipelines and automated project grouping.",
    highlights: [
      "Centralized student application management and multi-stage approval workflows",
      "Faculty guide allocation and automated project-ID grouping logic",
      "Structured weekly progress report submissions and faculty grading workflows",
      "Built within the CSPIT fellowship web architecture",
    ],
    stack: ["React.js", "TypeScript", "Laravel", "MySQL"],
    githubLink: null,
    liveLink: null,
    previewType: "internship",
    screenshot: null,
  },
];

export const skillCategories = [
  {
    category: "Programming Languages",
    items: [
      { name: "C", icon: "C" },
      { name: "C++", icon: "C++" },
      { name: "Java", icon: "Jv" },
      { name: "Python", icon: "Py" },
      { name: "JavaScript", icon: "JS" },
      { name: "PHP", icon: "PHP" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: "⚛" },
      { name: "Tailwind CSS", icon: "TW" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "Nd" },
      { name: "Express.js", icon: "Ex" },
      { name: "FastAPI", icon: "FA" },
      { name: "Laravel", icon: "Lv" },
      { name: "REST APIs", icon: "{}" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: "PG" },
      { name: "MySQL", icon: "SQL" },
      { name: "MongoDB", icon: "MG" },
    ],
  },
  {
    category: "Libraries",
    items: [
      { name: "PyMuPDF", icon: "PDF" },
      { name: "Recharts", icon: "📊" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "Git" },
      { name: "GitHub", icon: "GH" },
      { name: "Docker", icon: "Dk" },
      { name: "Postman", icon: "PM" },
      { name: "Vite", icon: "Vt" },
    ],
  },
  {
    category: "Core Computer Science",
    items: [
      { name: "Data Structures and Algorithms", icon: "DSA" },
      { name: "Object-Oriented Programming", icon: "OOP" },
      { name: "DBMS", icon: "DB" },
      { name: "Operating Systems", icon: "OS" },
      { name: "Computer Networks", icon: "CN" },
      { name: "Complexity Analysis", icon: "O(n)" },
    ],
  },
];

// Centralized Certificate Data
// Add your actual PDF files to public/certificates/ and set pdfPath accordingly.
export const certifications = [
  {
    id: "dsa-java-nptel",
    title: "DSA using Java",
    issuer: "NPTEL Elite",
    badge: "Elite",
    pdfPath: "/certificates/dsa-using-java-nptel.pdf",
    pdfAvailable: false, // Set to true once the PDF file is placed in public/certificates/
  },
  {
    id: "algo-design-bits",
    title: "Algorithm Design",
    issuer: "BITS Pilani",
    badge: "Verified",
    pdfPath: "/certificates/algorithm-design-bits-pilani.pdf",
    pdfAvailable: false,
  },
  {
    id: "foundations-dsa-packt",
    title: "Foundations of DSA",
    issuer: "Packt",
    badge: "Course",
    pdfPath: "/certificates/foundations-of-dsa-packt.pdf",
    pdfAvailable: false,
  },
  {
    id: "core-java-learnquest",
    title: "Core Java",
    issuer: "LearnQuest",
    badge: "Specialization",
    pdfPath: "/certificates/core-java-learnquest.pdf",
    pdfAvailable: false,
  },
  {
    id: "cpp-codio",
    title: "Programming in C++",
    issuer: "Codio",
    badge: "Verified",
    pdfPath: "/certificates/programming-in-cpp-codio.pdf",
    pdfAvailable: false,
  },
  {
    id: "python-google",
    title: "Crash Course on Python",
    issuer: "Google",
    badge: "Certificate",
    pdfPath: "/certificates/crash-course-on-python-google.pdf",
    pdfAvailable: false,
  },
];

export const beyondCode = {
  leadership: [
    {
      id: "coders-arcade",
      role: "Creator Team Lead",
      organization: "Coders Arcade 2.0",
      description:
        "Led the media and photography team, coordinating full event coverage, visual storytelling, and team scheduling throughout the hackathon.",
      highlights: ["Led media & photography team", "Coordinated end-to-end event coverage"],
      photo: null, // Add personal event photo path if available
    },
    {
      id: "sports-coordinator",
      role: "Departmental Sports Coordinator",
      organization: "IT Department, CHARUSAT",
      description:
        "Coordinated with five fellow coordinators to organize departmental tournaments and worked closely with 7+ girls' teams to ensure smooth execution.",
      highlights: ["Coordinated with 5 coordinators", "Worked with 7+ girls' teams"],
      photo: null,
    },
  ],
  hackathons: {
    highlight: "Markup Mania – Finalist",
    summary: "Participated in 5+ national hackathons, collaborating under tight deadlines to ship working prototypes.",
    events: ["Markup Mania (Finalist)", "Odoo", "Odoo × NMIT", "Odoo × KSV", "HackTrek", "MindSprint"],
  },
};

export const education = {
  degree: "Bachelor of Technology – Information Technology",
  institution: "Charotar University of Science and Technology (CHARUSAT)",
  period: "July 2024 – July 2028",
  location: "Changa, Gujarat, India",
};

export const leetcodeBaseline = {
  username: "Hiteshree_chauhan_it",
  profileUrl: "https://leetcode.com/u/Hiteshree_chauhan_it/",
  problemsSolved: "160+",
  lastUpdated: "Resume baseline (2026)",
};
