/**
 * Projects Data & Filter Configurations
 * 
 * Used by Projects.jsx to dynamically render featured portfolio items.
 */

export const projectsData = [
  {
    id: 1,
    title: "Natanim Fund — Community Financial Telegram Bot",
    category: "bots",
    type: "FINTECH BOT & BACKEND",
    description:
      "A production-grade financial Telegram bot engineered for Arbaminch University Christian Students fellowship to manage monthly community fund obligations, verify CBE Bank & CBE Birr transfers, automate dual-calendar reminders, and export audit-ready CSV reports.",
    tools: ["Node.js", "Telegraf API", "SQLite / Turso", "better-sqlite3", "node-cron", "JavaScript"],
    role: "Lead Backend & Bot Architect",
    code: "https://github.com/yigermaladinew97-a11y/Natanim-Fund-",
    demo: "https://github.com/yigermaladinew97-a11y/Natanim-Fund-",
    featured: true,
    stats: { db: "SQLite ACID", i18n: "Amharic & EN" },
    gradient: "from-[#16f2b3]/20 via-[#0ea5e9]/15 to-[#b249f8]/10",
    image: "/natanim-bot-preview.svg",
  },
  {
    id: 2,
    title: "DocDiff Pro — Intelligent Document Difference Checker",
    category: "fullstack",
    type: "AI & FULL-STACK SAAS",
    description:
      "An enterprise-grade document comparison platform that analyzes lexical word-by-word diffs and semantic context across PDFs, Word, Excel, and PPTX files using Gemini 2.5 Flash AI, interactive 3D physics cards, and synchronized side-by-side redline viewing.",
    tools: ["React", "Node.js", "Express.js", "Gemini AI", "Tailwind CSS", "Vite"],
    role: "Lead Full-Stack Developer",
    code: "https://github.com/yigermaladinew97-a11y/Document-Difference-checker",
    demo: "https://github.com/yigermaladinew97-a11y/Document-Difference-checker",
    featured: true,
    stats: { formats: "PDF/DOCX/XLSX", ai: "Gemini 2.5 Flash" },
    gradient: "from-[#0ea5e9]/20 via-[#16f2b3]/15 to-[#b249f8]/10",
    image: "/docdiff-preview.jpg",
  },
  {
    id: 3,
    title: "CryptoPulse — Real-Time Market Terminal",
    category: "frontend",
    type: "FINTECH DASHBOARD",
    description:
      "High-frequency cryptocurrency market tracker displaying streaming order books, Candlestick charting, portfolio balancing algorithms, and instant trade alerts via WebSockets.",
    tools: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "REST APIs"],
    role: "Frontend Specialist",
    code: "https://github.com/",
    demo: "https://cryptopulse.example.com",
    featured: false,
    stats: { pairs: "500+", uptime: "99.9%" },
    gradient: "from-[#0ea5e9]/20 via-[#16f2b3]/15 to-[#b249f8]/10",
    image:
      "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "ShopSphere — Modern E-Commerce Storefront",
    category: "fullstack",
    type: "E-COMMERCE SUITE",
    description:
      "Fast, responsive e-commerce web application with sub-second page transitions, full shopping cart management, product filtering, and an intuitive customer checkout experience.",
    tools: ["Next.js", "React", "Express.js", "MongoDB", "Tailwind CSS", "Stripe API"],
    role: "Full-Stack Developer",
    code: "https://github.com/",
    demo: "https://shopsphere.example.com",
    featured: false,
    stats: { orders: "25k+", rating: "4.9★" },
    gradient: "from-[#ff6b6b]/20 via-[#b249f8]/15 to-[#16f2b3]/10",
    image:
      "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80",
  },
];

export const filterCategories = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "bots", label: "TG Bots" },
];
