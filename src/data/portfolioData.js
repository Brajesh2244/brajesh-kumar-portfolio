// ============================================================
// portfolioData.js — Developer Portfolio Data
// This file controls ALL content, links, and text on the website.
// ============================================================

export const personalInfo = {
  name: "Brajesh Kumar",
  firstName: "Brajesh Kumar",
  brandName: "Brajesh Kumar", // shown in the preloader, navbar and footer
  title: "Java FullStack Developer",
  location: "Bengaluru, India",
  phone: "+919117252022",
  emails: {
    primary: "brajesh552077@gmail.com",
    secondary: "",
  },
  summary:
    "Aspiring Java Full Stack Developer with skills in Java, Spring Boot, LLM, RAG, Microservices, Apache Kafka, React, MySQL, and REST APIs.",
  resumeUrl: "/Brajesh_Kumar_Resume.pdf", // put the PDF inside /public
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/Brajesh2244",
  linkedin: "https://www.linkedin.com/in/brajeshkumar380/",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Brajesh Kumar",
  titleHighlight: "Java Full Stack Developer",
  subtitle:
    "Passionate about building scalable web applications and high-performance RESTful APIs with Java, Spring Boot, and modern React.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:brajesh552077@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Brajesh_Kumar_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  // HTML is allowed here (it is rendered with dangerouslySetInnerHTML) — keep it YOUR OWN trusted text.
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Brajesh Kumar</span>, an MCA graduate and Java Full Stack Developer based in Bengaluru, India. I specialize in building scalable web applications with Core & Advanced Java, Spring Boot, and modern React.js, backed by hands-on experience from my Java Developer internship at TAP Academy. My goal is to engineer robust backend architectures, write clean and efficient code, and deliver reliable digital experiences.`,
  techStack: [
    "Java",
    "Spring Boot",
    "React.js",
    "MySQL",
    "Tailwind CSS",
    "Spring AI",
  ],
};

export const introVideo = {
  badge: "Meet Me",
  heading: "Watch My Introduction",
  description:
    "A short introduction to my journey, skills, and passion for software development.",
  youtubeUrl:
    "https://drive.google.com/file/d/1j3PVo6BAD5KiqPZluFhYstK5iP_3gDhW/view?usp=drive_link",
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world products",
  description:
    "A disciplined engineering approach focusing on scalability, clean code, and seamless user experiences.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "Analyze functional requirements, system constraints, and data flows to design optimal architectures.",
    },
    {
      number: "02",
      title: "Design",
      text: "Structure normalized database schemas, define RESTful API contracts, and craft responsive UI mockups.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Implement clean, modular code with Spring Boot, JPA, React.js, and state management via Redux Toolkit.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Verify endpoints with Postman, optimize performance bottlenecks, and deploy production-ready applications.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming",
      skills: [
        { name: "Java (Core & Advanced)" },
        { name: "Java 8" },
        { name: "SQL" },
        { name: "JavaScript" },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Spring Boot" },
        { name: "Spring Security" },
        { name: "Spring Cloud" },
        { name: "RESTful APIs" },
        { name: "Hibernate & JPA" },
        { name: "Servlets & JSP" },
        { name: "Microservices" },
        { name: "Apache Kafka" },
      ],
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js" },
        { name: "Redux Toolkit" },
        { name: "Tailwind CSS" },
        { name: "HTML5 & CSS3" },
      ],
    },
    {
      title: "Databases & Tools",
      skills: [
        { name: "MySQL" },
        { name: "Git & GitHub" },
        { name: "Postman" },
        { name: "Docker & Docker Compose" },
        { name: "Spring AI" },
        { name: "LangChain4j" },
        { name: "LLMs & RAG" },
        { name: "Prompt Engineering" },
        { name: "AI Developer Tools" },
      ],
    },
  ],
};

export const leadershipList = [
  {
    title: "Sir MVIT Hackathon",
    description:
      "Competed and advanced to the qualifier round among 200+ participants by engineering optimized Java algorithmic solutions under strict constraints.",
    role: "Qualifier",
    badge: "Hackathon Qualifier",
  },
];

export const internshipsList = [
  {
    organization: "Tap Academy",
    role: "Java Developer Intern",
    duration: "April 2026 - November 2026",
    skills: [
      "Core & Advanced Java (OOP, Java 8, Multithreading)",
      "RESTful API & Microservices Development",
      "React.js Frontend–Backend Integration",
      "SQL Query Optimization & Debugging",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "JDBC",
      "MySQL",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Spring AI",
    ],
  },
];

export const softSkillsList = [
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Breaking down complex algorithmic challenges and optimizing application performance.",
  },
  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Collaborating seamlessly with cross-functional peers and actively participating in code reviews.",
  },
  {
    name: "Analytical Thinking",
    icon: "📈",
    desc: "Evaluating database query performance and assessing architectural trade-offs.",
  },
  {
    name: "Adaptability",
    icon: "⚡",
    desc: "Quickly learning and adopting emerging frameworks, libraries, and AI-assisted workflows.",
  },
];

export const projects = [
  {
    id: "project-one",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "FoodieHub – Food Delivery Web Application",
    description:
      "A full-stack food delivery application with restaurant discovery, dynamic menu management, cart handling, secure JWT authentication, and real-time order tracking.",
    techTags: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Hibernate",
      "MySQL",
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
    links: {
      github: "https://github.com/Brajesh2244",
      demo: "https://food-delivery-frontend-ruby-kappa.vercel.app/demo",
    },
    isFlagship: true,
    video: "https://food-delivery-frontend-ruby-kappa.vercel.app/demo",
  },
  {
    id: "project-two",
    number: "02",
    badge: null,
    title: "AI-Enhanced E-Commerce Platform",
    description:
      "A full-stack e-commerce application featuring secure user authentication, catalog management, interactive shopping cart, and order processing workflows.",
    techTags: [
      "Java",
      "JDBC",
      "SQL",
      "Servlets",
      "JSP",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript",
    ],
    links: {
      github: "https://github.com/Brajesh2244",
      demo: "https://fashion-store-bay.vercel.app/demo",
    },
    isFlagship: false,
    video: "https://fashion-store-bay.vercel.app/demo",
  },
];

// Used only by the optional Certificates component (bonus step)
export const certificates = {
  featured: [
    {
      name: "Oracle Certified Foundations Associate",
      issuer: "Oracle",
      icon: "🏅",
    },
    {
      name: "Web Development Certification",
      issuer: "Internshala",
      icon: "📜",
    },
    { name: "Campus Hero Webinar", issuer: "Coding Ninjas", icon: "🎯" },
  ],
  viewAllUrl: "https://www.linkedin.com/in/brajeshkumar380/",
};

export const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "Sir M. Visvesvaraya Institute of Technology (VTU)",
  cgpa: "CGPA: 8.8 / 10.0",
  graduation: "2023 - 2025",
  twelfth: "BCA, Jharkhand Rai University (CGPA: 7.9)",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Java FullStack Developer",
    "Spring Boot · React · MySQL",
    "Building Scalable Web Solutions",
  ],
  credential: "MCA — Sir M. Visvesvaraya Institute of Technology",
  copyright: `© ${new Date().getFullYear()} Brajesh Kumar | Built with React`,
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId:
    import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId:
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey:
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
