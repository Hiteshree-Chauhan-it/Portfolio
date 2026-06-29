export const personalInfo = {
  name: "Hiteshree Chauhan",
  title: "",
  tagline:
    "A C++ developer passionate about DSA, System Design, AI/ML, and building scalable applications with the MERN stack while actively contributing to Girlscript Summer of Code 2026.",
  email: "hiteshreechauhanit@gmail.com",
  location: "Gujarat , India",
  github: "https://github.com/Hiteshree-Chauhan-it",
  linkedin: "www.linkedin.com/in/hiteshree-chauhan-144543331",
  resumeLink: "/Hiteshree_Resume.pdf",
  avatarInitials: "HC",
};

export const aboutText = {
  paragraphs: [
    "I'm a passionate software developer with a strong foundation in C++ and Data Structures & Algorithms. I enjoy building modern web applications with the MERN stack and am currently implementing and enhancing my full-stack skills through open-source contributions in Girlscript Summer of Code 2026. I've also recently started exploring System Design to better understand scalable software architectures. Alongside this, I'm expanding my knowledge in AI/ML using Python and libraries such as NumPy, Pandas, and Matplotlib. I enjoy collaborating on impactful projects, continuously learning new technologies, and building solutions that create real-world value.",
  ],
  facts: [
    { label: "Projects", value: "3+" },
    { label: "Hackathons", value: "10+" },
    { label: "Team Lead", value: "2+" },
    { label: "Certifications", value: "9+" },
  ],
};

export const skills = [
  // Programming Languages
  { name: "C", level: 70, category: "Programming Languages" },
  { name: "C++", level: 80, category: "Programming Languages" },
  { name: "Java", level: 55, category: "Programming Languages" },
  { name: "Python", level: 60, category: "Programming Languages" },
  { name: "JavaScript", level: 65, category: "Programming Languages" },

  // Web Development
  { name: "HTML", level: 85, category: "Web Development" },
  { name: "CSS", level: 85, category: "Web Development" },
  { name: "Tailwind CSS", level: 50, category: "Web Development" },
  { name: "React.js", level: 70, category: "Web Development" },
  { name: "Redux", level: 30, category: "Web Development" },

  // Data Science & Libraries
  { name: "NumPy", level: 50, category: "Data Science & Libraries" },
  { name: "Pandas", level: 55, category: "Data Science & Libraries" },
  { name: "Matplotlib", level: 45, category: "Data Science & Libraries" },
  { name: "Seaborn", level: 40, category: "Data Science & Libraries" },

  // Databases
  { name: "MySQL", level: 60, category: "Databases" },
  { name: "MongoDB", level: 45, category: "Databases" },
  { name: "SQL", level: 65, category: "Databases" },

  // Tools & Technologies
  { name: "Git", level: 80, category: "Tools & Technologies" },
  { name: "GitHub", level: 80, category: "Tools & Technologies" },
  { name: "ChatGPT", level: 85, category: "Tools & Technologies" },
  { name: "WordPress", level: 50, category: "Tools & Technologies" },
  { name: "Microsoft Excel", level: 65, category: "Tools & Technologies" },

  // Core Computer Science
  { name: "Data Structures", level: 50, category: "Core Computer Science" },
  { name: "Algorithms", level: 65, category: "Core Computer Science" },
  { name: "DBMS", level: 60, category: "Core Computer Science" },
  {name: "Software Development",level: 65,category: "Core Computer Science",},
  { name: "SDLC", level: 60, category: "Core Computer Science" },

  // Development Methodologies
  { name: "Agile", level: 60, category: "Development Methodologies" },
  { name: "Scrum", level: 55, category: "Development Methodologies" },
  {name: "Agile Software Development",level: 60,category: "Development Methodologies"},

  // Concepts & Practices
  { name: "Problem Solving", level: 75, category: "Concepts & Practices" },
  { name: "Coding Practices", level: 70, category: "Concepts & Practices" },
  { name: "Pattern Recognition", level: 65, category: "Concepts & Practices" },

  // Soft Skills
  { name: "Teamwork", level: 80, category: "Soft Skills" },
  { name: "Leadership", level: 80, category: "Soft Skills" },
  { name: "Effective Communication", level: 85, category: "Soft Skills" },
  { name: "Self-learning", level: 85, category: "Soft Skills" },
];

export const projects = [
  {
    id: 1,
    title: "Destination 0 km ",
    description:
      "From dreaming to planning to traveling — simplify your trips with a guide designed to make every journey smooth and memorable.",
    tags: ["HTML", "CSS", "JavaScript", "Php"],
    githubLink:
      "https://github.com/Hiteshree-Chauhan-it/Travel-Guide-Destination-0-km- ",
    featured: true,
  },
  {
    id: 2,
    title: "EcoShield - Ai",
    description:
      "EcoShield - AI is an AI-powered ESG fraud detection system that analyzes carbon emissions and sustainability data to identify greenwashing and ensure transparent, accountable reporting.",
    tags: ["React.js", "Node.js", "Rest APIs", "Python"],
    githubLink: "https://github.com/Hiteshree-Chauhan-it/Ecoshield-Ai",
    featured: true,
  },
  {
    id: 3,
    title: "MarketMirror - Stock Market Dashboard",
    description:
      "Currently working : The Website provides real-time stock market data, interactive charts, and personalized watchlists, empowering users to make informed investment decisions with ease.",
    tags: ["React", "API", "python"],
    githubLink: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Khoj",
    description:
      "Currently working : Khoj Smartly handle Lost and found items using smart image recognization.",
    tags: ["React", "Vite", "Python", "Node.js"],
    githubLink: "#",
    featured: false,
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
