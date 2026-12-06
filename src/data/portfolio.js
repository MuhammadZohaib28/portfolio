import portfolioImage from "../Images/project1.png";
import fiverrImage from "../Images/fiverrproject.png";
import cryptoImage from "../Images/cryptoo.png";
import excuseImage from "../Images/funnyexcusee.png";
import apparelImage from "../Images/teenziapparal.png";
import countryImage from "../Images/country.png";
import figmaImage from "../Images/figmatoreact.png";
import foodImage from "../Images/fooddel.png";
import pekisaImage from "../Images/PEKISA.png";
import eshopImage from "../Images/Eshop.png";
import nsfImage from "../Images/nsfimage.png";
import dubaiImage from "../Images/dubai.png";
import architectureImage from "../Images/architecture.png";

export const profile = {
  name: "Muhammad Zohaib",
  fullName: "Muhammad Zohaib Soomro",
  role: "Full Stack Software Engineer & SaaS Founder",
  location: "Karachi, Pakistan",
  email: "zohaibsoomro0101@gmail.com",
  bio: "I build complete digital products—from expressive interfaces to multi-tenant architecture, AI workflows, integrations, and release-ready systems.",
  links: {
    github: "https://github.com/MuhammadZohaib28",
    linkedin: "https://www.linkedin.com/in/muhammad-zohaib-b94280190/",
    product: "https://taleeemportal.online",
    productDemo: "https://taleeemportal.online/demo",
  },
};

export const featuredProjects = [
  {
    id: "taleeemportal",
    index: "01",
    name: "TaleeemPortal",
    eyebrow: "Founder-led SaaS",
    headline: "One school platform. Cleanly separated tenants.",
    summary: "A multi-tenant school operations product with role-based portals, central administration, and isolated data.",
    contribution: "Product architecture, frontend, APIs, tenant isolation, data models, deployment, demos, and onboarding.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Redis"],
    href: "https://taleeemportal.online",
    demo: "https://taleeemportal.online/demo",
    tone: "lime",
    visual: "tenants",
  },
  {
    id: "crashfarm",
    index: "02",
    name: "CrashFarm",
    eyebrow: "AI product engineering",
    headline: "Structured AI workflows built for real product decisions.",
    summary: "AI-assisted product workflows that move founder inputs through planning, execution, review, and human approval.",
    contribution: "Full-stack features, agent workflows, retrieval, streaming experiences, integrations, quality, and release readiness.",
    stack: ["Next.js", "TypeScript", "Qdrant", "LLM APIs"],
    tone: "pink",
    visual: "agents",
  },
  {
    id: "podnuh",
    index: "03",
    name: "Podnuh.Tech",
    eyebrow: "Marketplace engineering",
    headline: "A marketplace system from seller onboarding to checkout.",
    summary: "Multi-tenant marketplace engineering for storefronts, catalogs, product operations, and payments.",
    contribution: "Application architecture, data modelling, environment readiness, integration planning, and release documentation.",
    stack: ["TypeScript", "PostgreSQL", "Redis", "Stripe Connect"],
    tone: "cyan",
    visual: "marketplace",
  },
  {
    id: "goldguard",
    index: "04",
    name: "GoldGuard",
    eyebrow: "Independent product concept",
    headline: "A resilient emergency network for local businesses.",
    summary: "An emergency alert concept connecting local alarms, resilient communication, and location sharing for gold shops.",
    contribution: "System architecture, authorization, hardware planning, communication paths, and business viability exploration.",
    stack: ["IoT architecture", "Resilient messaging", "Access control"],
    tone: "orange",
    visual: "network",
  },
];

export const archiveProjects = [
  { id: "portfolio-v1", name: "Portfolio Website", type: "Personal build", description: "An earlier responsive portfolio with light and dark modes—the project that started this evolving web presence.", stack: ["React", "CSS"], image: portfolioImage, code: "https://github.com/MuhammadZohaib28/React-Portfolio-Website", live: "https://muhammadzohaibportfolio.vercel.app/", tone: "violet" },
  { id: "fiverr-clone", name: "Fiverr Clone", type: "Frontend study", description: "A marketplace interface study focused on translating a large product experience into reusable React views.", stack: ["React", "SCSS"], image: fiverrImage, code: "https://github.com/MuhammadZohaib28/Fiverr-Clone-ReactJS-Frontend-Part-", tone: "green" },
  { id: "crypto-prices", name: "Real-time Crypto Prices", type: "API experiment", description: "A compact digital-currency price explorer created while learning live API-driven React interfaces.", stack: ["React", "REST API"], image: cryptoImage, code: "https://github.com/MuhammadZohaib28/CryptoPriceApp", tone: "blue" },
  { id: "excuse-generator", name: "Funny Excuse Generator", type: "Playful experiment", description: "A small category-based generator that turns a simple public API into a quick, playful interaction.", stack: ["React", "REST API"], image: excuseImage, code: "https://github.com/MuhammadZohaib28/funnyexcusegenerator", live: "https://funnyexcusegenerator.vercel.app/", tone: "yellow" },
  { id: "teenziee", name: "Teenziee Apparel", type: "Commerce study", description: "A responsive clothing storefront exploring product presentation, browsing, and ecommerce UI patterns.", stack: ["React", "CSS"], image: apparelImage, code: "https://github.com/MuhammadZohaib28/Clothing-Store-Frontend", tone: "pink" },
  { id: "country-explorer", name: "Know Your Country", type: "API experiment", description: "A country explorer that turns REST data into a searchable, responsive information interface.", stack: ["React", "REST API"], image: countryImage, code: "https://github.com/MuhammadZohaib28/CountryRestApi", live: "https://countrydata-smoky.vercel.app/", tone: "cyan" },
  { id: "figma-react", name: "Figma to React", type: "Interface build", description: "A design-to-code exercise focused on close visual translation and responsive component structure.", stack: ["React", "Tailwind CSS"], image: figmaImage, code: "https://github.com/MuhammadZohaib28/figmatoreact", live: "https://figmatoreact.vercel.app/", tone: "orange" },
  { id: "food-delivery", name: "Food Delivery App", type: "Product UI", description: "A responsive food-ordering frontend built as a deeper Next.js, TypeScript, and Tailwind exercise.", stack: ["Next.js", "TypeScript", "Tailwind CSS"], image: foodImage, code: "https://github.com/MuhammadZohaib28/fooddeliveryapp", live: "https://fooddeliveryapp-omega.vercel.app/", tone: "red" },
  { id: "on-the-way", name: "On The Way", type: "Client project", description: "An autonomous-shopping marketing experience built with motion-led React interactions and responsive layouts.", stack: ["React", "Framer Motion", "SCSS"], code: "https://github.com/MuhammadZohaib28/onthewaytesting", live: "https://ontheway.store/", tone: "lime" },
  { id: "pekisa", name: "PEKISA", type: "Client project", description: "A focused domain-appraisal frontend delivered with responsive React components and search-friendly structure.", stack: ["React", "Tailwind CSS"], image: pekisaImage, code: "https://github.com/MuhammadZohaib28/Pekisa", live: "https://pekisa.vercel.app/", tone: "violet" },
  { id: "eshop", name: "Eshop", type: "Client project", description: "An ecommerce landing experience exploring utility-first styling, product storytelling, and scroll motion.", stack: ["React", "Tailwind CSS", "AOS"], image: eshopImage, code: "https://github.com/MuhammadZohaib28/Eshop-TailwindCSS-Project", live: "https://eshop-ecru-two.vercel.app/", tone: "blue" },
  { id: "nsf-admin", name: "NSF Admin Portal", type: "Full-stack client project", description: "An administration portal combining operational interfaces, motion, data handling, and a MongoDB backend.", stack: ["Next.js", "MongoDB", "Tailwind CSS"], image: nsfImage, live: "https://portal.nayeesubahfoundation.org/", tone: "green" },
  { id: "dubai-drifters", name: "Dubai Drifters", type: "Full-stack client project", description: "A custom business website pairing a fast, responsive frontend with a MongoDB-backed implementation.", stack: ["JavaScript", "Tailwind CSS", "MongoDB"], image: dubaiImage, live: "https://www.dubaidrifters.com/", tone: "yellow" },
  { id: "atelier-north", name: "Atelier North", type: "Architecture concept", description: "A premium editorial website concept with project storytelling, service pages, parallax, and restrained motion.", stack: ["Next.js", "Tailwind CSS", "Framer Motion"], image: architectureImage, live: "https://kensingtondesignhouse.vercel.app/", tone: "orange" },
];

export const experience = [
  { period: "2026—now", company: "Smaash Labs LLC", role: "Application Developer", summary: "AI products and marketplaces across full-stack delivery, integrations, and release readiness." },
  { period: "2025—now", company: "TaleeemPortal", role: "Founder & Full Stack Developer", summary: "Founded and built a multi-tenant school administration SaaS for private schools." },
  { period: "2024—2025", company: "Miletap Private Limited", role: "Junior Frontend ReactJS Developer", summary: "Built business interfaces, REST flows, exports, filters, pagination, and data visualizations." },
  { period: "2024", company: "Nayee Subah Foundation", role: "Web Development Trainer", summary: "Taught React through practical projects and deployment guidance." },
  { period: "From 2023", company: "Independent", role: "React.js & Full Stack Developer", summary: "Translated client requirements into responsive websites and web applications." },
];

export const skills = ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "Docker", "Multi-tenant SaaS", "LLM workflows", "RAG", "Qdrant", "Playwright", "Product thinking"];

export const credentials = [
  { label: "Introduction to Front-End Development", issuer: "Meta", href: "https://coursera.org/verify/6EK63BHAJMW3" },
  { label: "Front-end Development with ReactJS", issuer: "Coursera", href: "https://coursera.org/verify/GSGLRUF97SZ5" },
  { label: "React.js and JavaScript", issuer: "DevTown", href: "https://cert.devtown.in.tech/verify/Z2aH5S8" },
];
