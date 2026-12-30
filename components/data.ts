export const email = "mishrashutosh18@gmail.com";
export const profiles = {
  GitHub: "https://github.com/ashutosh0203",
  LinkedIn: "https://www.linkedin.com/in/ashutosh-mishra-500003247/",
  LeetCode: "https://leetcode.com/u/mishrashutosh18/",
};
export const codingStats = {
  problemsSolved: 500,
  peakLeetCodeRating: 1833,
};

// Project descriptions and capabilities are based on the public GitHub repositories.
export const projects = [
  {
    name: "ChatApp",
    previewKind: "chat",
    previewImage: null as string | null,
    caseStudy:
      "The authentication flow queues email delivery through RabbitMQ while Redis handles OTP expiration and request limits. Separating User, Chat and Mail into independent services keeps authentication, messaging and notification responsibilities distinct.",
    type: "Distributed systems",
    category: "Full stack",
    summary:
      "A real-time messaging platform with independently deployable User, Chat and Mail microservices.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "RabbitMQ",
      "Redis",
      "Cloudinary",
      "Docker",
      "AWS EC2",
    ],
    details: [
      "Email-based passwordless login with Redis OTP storage, expiration, rate limiting and JWT.",
      "Real-time text and image messages, typing indicators, presence and read receipts via Socket.IO.",
      "REST and RabbitMQ link the three services. The documented deployment uses Docker and PM2 on AWS EC2.",
    ],
    github: "https://github.com/ashutosh0203/ChatApp",
    live: "http://3.82.23.125:3000/login",
    metric: "3",
    metricLabel: "independent services",
  },
  {
    name: "DocSpeak",
    previewKind: "doc",
    previewImage: null as string | null,
    caseStudy:
      "Docling extracts content from documents and websites, and LangChain chunks the text. Hugging Face embeddings are stored in FAISS, allowing the application to retrieve relevant passages before sending context to the language model. Speech recognition and text-to-speech provide an alternative to typing.",
    type: "Generative AI",
    category: "AI / ML",
    summary:
      "A voice-enabled document Q&A chatbot using retrieval-augmented generation and semantic search.",
    stack: [
      "Python",
      "Streamlit",
      "LangChain",
      "FAISS",
      "Hugging Face",
      "OpenRouter",
      "Docling",
      "SpeechRecognition",
      "pyttsx3",
    ],
    details: [
      "Upload PDF, DOCX, PPTX and HTML files or add website URLs to a searchable knowledge base.",
      "Retrieve relevant chunks using embeddings and FAISS similarity search.",
      "Ask questions through text or speech, receive spoken or written answers, and retain conversation history.",
    ],
    github: "https://github.com/ashutosh0203/DocSpeak",
    metric: "5",
    metricLabel: "document and web sources",
  },
  {
    name: "QuickMart",
    previewKind: "shop",
    previewImage: null as string | null,
    caseStudy:
      "Redux Toolkit and RTK Query organize client-side API data, authentication, favorites and cart state. The Express backend exposes routes for users, categories, products, uploads and orders, with a PayPal configuration endpoint for checkout.",
    type: "E-commerce",
    category: "Full stack",
    summary:
      "A shopping platform with product discovery, cart, checkout, order history and an admin dashboard.",
    stack: [
      "React",
      "Vite",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "PayPal",
    ],
    details: [
      "Browse, filter and search products, manage a cart and save favorites.",
      "Authentication, checkout, payment integration and customer order history.",
      "Admin dashboard for product, user and order management, including order status updates.",
    ],
    github: "https://github.com/ashutosh0203/QuickMart",
    metric: "End-to-end",
    metricLabel: "shopping workflow",
  },
  {
    name: "Finance Dashboard Backend",
    previewKind: "finance",
    previewImage: null as string | null,
    caseStudy:
      "The backend separates authentication, user management, financial records and dashboard analytics into modules. Express middleware handles authentication and role checks, Zod validates inputs, and MongoDB aggregation pipelines compute summary and trend data.",
    type: "Backend & analytics",
    category: "Backend",
    summary:
      "A role-based finance API for managing financial records and generating dashboard analytics.",
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Zod",
      "bcryptjs",
    ],
    details: [
      "Viewer, Analyst and Admin roles with separate permissions for records, trends and user management.",
      "Financial record endpoints with date, type and category filters, sorting and pagination.",
      "Aggregation-based income, expense, balance, recent activity and monthly trend endpoints, plus validation and soft deletion.",
    ],
    github: "https://github.com/ashutosh0203/financial-dashboard-backend",
    metric: "3",
    metricLabel: "access roles",
  },
  {
    name: "URL Shortener",
    previewKind: "url",
    previewImage: null as string | null,
    caseStudy:
      "The creation route generates an eight-character Nano ID and stores the original URL in MongoDB. Each redirect appends a visit timestamp, which the analytics route uses to report recorded clicks.",
    type: "REST API & analytics",
    category: "Backend",
    summary:
      "An Express-based URL shortening service with persistent short links and click analytics.",
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Nano ID"],
    details: [
      "Creates and stores short IDs for supplied URLs via a JSON REST endpoint.",
      "Redirects visitors to the original URL and records visit timestamps.",
      "Returns per-link click totals and visit history through an analytics endpoint.",
    ],
    github: "https://github.com/ashutosh0203/URL_Shortner",
    metric: "8 characters",
    metricLabel: "short link identifier",
  },
  {
    name: "Password Generator",
    previewKind: "password",
    previewImage: "/projects/password-generator.png" as string | null,
    caseStudy:
      "A compact React utility demonstrates controlled interface inputs, configurable generation options and clipboard interaction. The repository includes the original application screenshot.",
    type: "Frontend utility",
    category: "Frontend",
    summary:
      "A responsive React utility that generates customizable random passwords and copies them to the clipboard.",
    stack: ["React", "JavaScript", "Vite", "Tailwind CSS"],
    details: [
      "Adjust the generated password length directly with a slider.",
      "Toggle numeric and special-character options.",
      "Copy the generated value using a single action.",
    ],
    github: "https://github.com/ashutosh0203/PasswordGenerator",
    metric: "1 click",
    metricLabel: "clipboard copy",
  },
] as const;

export const skills = [
  {
    name: "Languages",
    items: ["C++", "C", "Python", "JavaScript", "TypeScript"],
  },
  {
    name: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "CSS", "HTML"],
  },
  {
    name: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "REST APIs",
      "JWT",
      "Microservices",
    ],
  },
  {
    name: "AI / LLM",
    items: ["Generative AI", "LangChain", "RAG", "Vector Search", "LLM APIs"],
  },
  {
    name: "Data & infrastructure",
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "AWS EC2",
      "Docker",
    ],
  },
  {
    name: "Tools & platforms",
    items: ["Git", "GitHub", "Postman", "VS Code", "Linux"],
  },
  {
    name: "Core computer science",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

// Edit these values to personalize the portfolio as you add more content.
export const personal = {
  name: "Ashutosh Mishra",
  role: "Software developer",
  roleAlternatives: ["Full-stack developer", "Backend developer", "Applied AI developer"],
  availability: "Open to opportunities",
  headline: ["Making ideas", "work."],
  introduction:
    "I create thoughtful digital experiences, from the interface you touch to the systems that make it work.",
  about:
    "I’m Ashutosh, a software developer who enjoys making complex things feel simple. I’m drawn to the intersection of design, engineering, and the little details that make software feel human.",
  location: "India",
  background: "Computer Science & Engineering",
  portrait: null as string | null,
  currently:
    "Exploring full-stack engineering, distributed systems and applied AI.",
};

export type ExperienceEntry = {
  organization: string;
  title: string;
  description: string;
  period?: string;
};

export const experience: { technical: ExperienceEntry[]; nonTechnical: ExperienceEntry[] } = {
  technical: [],
  nonTechnical: [
    {
      organization: "CollegeSetu",
      title: "Mentorship & team leadership",
      description:
        "Worked alongside the founding team on mentorship strategies and led a 15-member team supporting career and academic development.",
    },
    {
      organization: "Solasta",
      title: "Event coordination",
      description:
        "Led a 20-member volunteer team and coordinated logistics for a tech and cultural festival with 500+ participants.",
    },
  ],
};
