export const profile = {
  name: "Kamran Ali",
  greeting: "Asslam Alikum, I'm",
  role: "Senior MERN Stack Developer",
  photo: "/assets/profile-suit.jpg",
  location: "Pakistan",
  email: "kamranali8329@gmail.com",
  phone: "+923081658329",
  linkedin: "https://www.linkedin.com/in/kamran-ali-b21538293/",
  github: "https://github.com/kamran-7775",
  summary:
    "Results-driven Senior MERN Stack Developer with expertise in building scalable, high-performance web applications using JavaScript, TypeScript, React.js, Next.js, Node.js, NestJS, and MongoDB. Skilled in developing responsive, user-centric interfaces with Tailwind CSS and Material UI while following clean architecture and best coding practices. Experienced in REST APIs, authentication systems, performance optimization, and full-stack application development.",
  tagline:
    "Passionate about delivering secure, efficient, and maintainable solutions with a strong focus on user experience, scalability, and modern web technologies.",
};

export type Skill = {
  name: string;
  icon: string;
  group: "Frontend" | "Backend" | "Tools";
  /** Official brand colour, used for the card's hover glow */
  color: string;
  /** Short descriptor shown on the card */
  note: string;
  /** Daily-driver tech: sits on the inner ring of the orbit */
  core?: boolean;
};

export const skills: Skill[] = [
  { name: "React JS", icon: "/assets/skills/react.svg", group: "Frontend", color: "#61DAFB", note: "UI library", core: true },
  { name: "Next.js", icon: "/assets/skills/nextjs.svg", group: "Frontend", color: "#111111", note: "React framework", core: true },
  { name: "Vue.js", icon: "/assets/skills/vue.svg", group: "Frontend", color: "#42B883", note: "Progressive framework" },
  { name: "Angular", icon: "/assets/skills/angular.svg", group: "Frontend", color: "#DD0031", note: "Enterprise framework" },
  { name: "TypeScript", icon: "/assets/skills/typescript.svg", group: "Frontend", color: "#3178C6", note: "Typed JavaScript", core: true },
  { name: "JavaScript", icon: "/assets/skills/javascript.svg", group: "Frontend", color: "#F7DF1E", note: "Language of the web" },
  { name: "Redux Toolkit", icon: "/assets/skills/redux.svg", group: "Frontend", color: "#764ABC", note: "State management" },
  { name: "Tailwind CSS", icon: "/assets/skills/tailwindcss.svg", group: "Frontend", color: "#38BDF8", note: "Utility-first CSS" },
  { name: "Material UI", icon: "/assets/skills/materialui.svg", group: "Frontend", color: "#007FFF", note: "Component library" },
  { name: "Bootstrap", icon: "/assets/skills/bootstrap.svg", group: "Frontend", color: "#7952B3", note: "CSS framework" },
  { name: "HTML5", icon: "/assets/skills/html5.svg", group: "Frontend", color: "#E34F26", note: "Markup" },
  { name: "CSS3", icon: "/assets/skills/css3.svg", group: "Frontend", color: "#1572B6", note: "Styling" },
  { name: "Express.js", icon: "/assets/skills/express.svg", group: "Backend", color: "#111111", note: "Node.js server", core: true },
  { name: "Nest.js", icon: "/assets/skills/nestjs.svg", group: "Backend", color: "#E0234E", note: "Node.js framework", core: true },
  { name: "MongoDB", icon: "/assets/skills/mongodb.svg", group: "Backend", color: "#47A248", note: "NoSQL database", core: true },
  { name: "PostgreSQL", icon: "/assets/skills/postgresql.svg", group: "Backend", color: "#4169E1", note: "SQL database" },
  { name: "MySQL", icon: "/assets/skills/mysql.svg", group: "Backend", color: "#4479A1", note: "SQL database" },
  { name: "Supabase", icon: "/assets/skills/supabase.svg", group: "Backend", color: "#3ECF8E", note: "Postgres backend" },
  { name: "Firebase", icon: "/assets/skills/firebase.svg", group: "Backend", color: "#FFCA28", note: "Auth & realtime DB" },
  { name: "GitHub", icon: "/assets/skills/github.svg", group: "Tools", color: "#181717", note: "Version control" },
  { name: "Figma", icon: "/assets/skills/figma.svg", group: "Tools", color: "#A259FF", note: "Design hand-off" },
];

export type Experience = {
  role: string;
  company: string;
  /** "YYYY-MM" — first month in the role */
  start: string;
  /** "YYYY-MM" — last month in the role; leave out if you still work there */
  end?: string;
  points: string[];
  responsibilities: string[];
};

const fullStackPoints = [
  "Implemented state management with Redux Toolkit to build scalable, efficient, high-performing application architectures.",
  "Integrated RESTful APIs for seamless data exchange, real-time updates, and improved system performance.",
  "Optimized backend functionality with MongoDB, including CRUD operations, database queries, and API development.",
  "Upgraded and extended existing web applications to meet evolving client requirements, following clean, maintainable code practices.",
];

export const experience: Experience[] = [
  {
    role: "MERN Stack Developer",
    company: "Digi Era Pro LLC",
    start: "2025-04",
    points: fullStackPoints,
    responsibilities: ["UI Implementation", "Functionality", "Responsive Design", "API Integration", "Backend Development"],
  },
  {
    role: "MERN Stack Developer",
    company: "VORDX Technologies",
    start: "2025-11",
    end: "2026-03",
    points: fullStackPoints,
    responsibilities: ["UI Implementation", "Functionality", "Responsive Design", "API Integration", "Backend Development"],
  },
  {
    role: "MERN Stack Developer",
    company: "Axis Coding & IT Solutions",
    start: "2025-01",
    end: "2025-10",
    points: [
      "Implemented scalable, high-performing web applications using Redux Toolkit, RESTful APIs, and MongoDB.",
      "Focused on clean, maintainable architecture with modern frontend technologies and responsive UI design.",
      "Consistently enhanced features, performance, and user experience to meet evolving client requirements.",
    ],
    responsibilities: ["UI Implementation", "Designing", "Functionality", "Responsive Design", "API Integration", "Backend Development"],
  },
  {
    role: "Front-End Developer",
    company: "Allied Tajar",
    start: "2024-03",
    end: "2024-10",
    points: [
      "Built responsive, high-performing web interfaces with modern frontend technologies.",
      "Focused on clean, maintainable architecture and responsive UI design.",
      "Enhanced features, performance, and user experience to meet evolving client requirements.",
    ],
    responsibilities: ["UI Implementation", "Designing", "Functionality", "Responsive Design"],
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Appointment SaaS Platform",
    description:
      "A production-level SaaS built at Vordx Technologies to manage business-wise campaigns, leads, and appointments using live APIs. Led API integration in TypeScript with real-time data handling, high performance, and a responsive UI.",
    image: "/assets/Appoint.png",
    tags: ["React", "TypeScript", "JavaScript", "Bootstrap", "SQL"],
    featured: true,
  },
  // TODO(Kamran): the 3 ERP projects and the e-commerce store below use placeholder
  // descriptions and stock photos (Unsplash) — replace with your real project details/screenshots.
  {
    title: "Business ERP Dashboard",
    description:
      "An ERP system that centralises sales, purchases, customers and reporting in one place — role-based access, real-time KPI dashboards and analytics charts to help managers make faster decisions.",
    image: "/assets/project/erp-analytics.jpg",
    tags: ["Next.js", "TypeScript", "NestJS", "MongoDB", "Tailwind CSS"],
  },
  {
    title: "Inventory & Warehouse ERP",
    description:
      "An inventory module for tracking stock across multiple warehouses — product catalogue, purchase orders, supplier management, stock transfers and low-stock alerts, backed by REST APIs.",
    image: "/assets/project/erp-inventory.jpg",
    tags: ["React", "Redux Toolkit", "Node.js", "PostgreSQL"],
  },
  {
    title: "HR & Finance ERP",
    description:
      "An HR and accounts module covering employee records, attendance, payroll, invoicing and expense tracking, with filterable reports and secure authentication.",
    image: "/assets/project/erp-finance.jpg",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Material UI"],
  },
  {
    title: "Modern E-Commerce Store",
    description:
      "A full-stack online store with product catalogue, search and filters, cart, checkout and order tracking, plus an admin panel to manage products, orders and customers.",
    image: "/assets/project/ecommerce-store.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
  },
  {
    title: "Crop Prediction System",
    description:
      "A web app for client Robot Jenn (Axis Coding & IT Solutions) that predicts crop types from environmental data with real-time results. Integrated real APIs and provided frontend support between backend and UI.",
    image: "/assets/crop.png",
    tags: ["React", "JavaScript", "Bootstrap", "CSS", "SQL"],
  },
  {
    title: "Artificial Intelligence",
    description:
      "A modern website about AI with sections on features, components, benefits, and queries, including direct access to ChatGPT.",
    image: "/assets/project/AI.png",
    tags: ["Bootstrap", "CSS", "HTML"],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export type Service = {
  title: string;
  description: string;
  icon: "frontend" | "backend" | "fullstack" | "dashboard";
  items: string[];
};

export const services: Service[] = [
  {
    title: "Frontend Development",
    description:
      "Pixel-perfect, responsive interfaces with React and Next.js — fast, accessible and built from reusable components.",
    icon: "frontend",
    items: ["React", "Next.js", "Vue.js", "Angular", "Tailwind CSS", "Material UI", "Redux Toolkit"],
  },
  {
    title: "Backend & APIs",
    description:
      "Secure, scalable REST APIs with Node.js and NestJS — authentication, business logic and well-modelled databases.",
    icon: "backend",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs", "Auth / JWT", "MongoDB", "PostgreSQL", "MySQL", "Supabase"],
  },
  {
    title: "Full-Stack Web Apps",
    description:
      "End-to-end MERN applications — from database schema to deployed product, with clean architecture throughout.",
    icon: "fullstack",
    items: ["MERN Stack", "TypeScript", "Performance", "Clean Architecture"],
  },
  {
    title: "ERP & SaaS Dashboards",
    description:
      "Data-heavy admin panels and business systems — role-based access, real-time data, reports and analytics.",
    icon: "dashboard",
    items: ["ERP Modules", "Admin Panels", "Role-based Access", "Analytics"],
  },
];

export const processSteps = [
  {
    title: "Discover",
    description:
      "Understand the business goal, users and requirements — then turn them into clear features and milestones.",
  },
  {
    title: "Architect",
    description:
      "Plan the data model, API contracts and component structure so the app is scalable from day one.",
  },
  {
    title: "Build & Integrate",
    description:
      "Develop the UI and backend in parallel, integrate real APIs, and keep the code typed, clean and reviewed.",
  },
  {
    title: "Test & Ship",
    description:
      "Optimise performance, test across devices, deploy — and keep improving based on real feedback.",
  },
];
