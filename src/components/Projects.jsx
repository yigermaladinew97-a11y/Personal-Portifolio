import { useState } from "react";
import { SectionHeader } from "./About";

const projectsData = [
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
    image: "/docdiff-preview.svg",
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

const filterCategories = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "bots", label: "TG Bots" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative w-full max-w-full overflow-hidden py-20 md:py-28">
      <div className="section-divider mb-20" />

      <div className="mx-auto w-full max-w-7xl min-w-0 px-3.5 sm:px-6 md:px-10">
        <SectionHeader
          subtitle="// WHAT I'VE BUILT"
          title="Featured Projects"
          highlightWord="Projects"
        />

        {/* ─── Filter Tabs ─── */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
          {filterCategories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`rounded-full px-5 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                activeFilter === tab.id
                  ? "bg-gradient-to-r from-[#16f2b3] to-[#b249f8] text-[#0d1224] font-bold shadow-[0_0_15px_rgba(22,242,179,0.3)]"
                  : "border border-white/10 bg-[#101426]/50 text-[#8892b0] hover:border-[#16f2b3]/30 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ─── Projects Grid (1 col on mobile, 2 cols on tablet & desktop) ─── */}
        <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="gradient-border group relative flex w-full min-w-0 max-w-full flex-col rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            >
              <div className="flex h-full w-full min-w-0 max-w-full flex-col justify-between rounded-2xl bg-[#0a0d1a] p-3.5 sm:p-5 md:p-6 lg:p-7 overflow-hidden">
                <div className="min-w-0">
                  {/* Top bar with terminal dots & project tag */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-3 gap-2 min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                        <span className="size-2 sm:size-2.5 rounded-full bg-[#ff5f57]" />
                        <span className="size-2 sm:size-2.5 rounded-full bg-[#febc2e]" />
                        <span className="size-2 sm:size-2.5 rounded-full bg-[#28c840]" />
                      </div>
                      <span className="ml-1 sm:ml-2 font-mono text-[11px] sm:text-xs text-[#8892b0] truncate">
                        project_0{index + 1}.tsx
                      </span>
                    </div>

                    <span className="shrink-0 rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 px-2 sm:px-2.5 py-0.5 font-mono text-[8.5px] sm:text-[10px] uppercase tracking-wider text-[#16f2b3]">
                      {project.type}
                    </span>
                  </div>

                  {/* Title & Role */}
                  <div className="mt-4 min-w-0">
                    <h3 className="font-display text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-[#16f2b3] leading-snug break-words">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#b249f8] truncate">
                      Role: {project.role}
                    </p>
                  </div>

                  {/* Project Screenshot / Mockup Frame */}
                  <div className="relative mt-4 w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d1224] transition-all duration-500 group-hover:border-[#16f2b3]/40 group-hover:shadow-[0_12px_30px_rgba(22,242,179,0.12)]">
                    {/* Simulated Browser Bar */}
                    <div className="flex items-center justify-between gap-1.5 sm:gap-2 border-b border-white/5 bg-[#101426]/90 px-2.5 sm:px-3 py-2 backdrop-blur-md min-w-0">
                      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                        <span className="size-1.5 sm:size-2 rounded-full bg-[#ff5f57]/80" />
                        <span className="size-1.5 sm:size-2 rounded-full bg-[#febc2e]/80" />
                        <span className="size-1.5 sm:size-2 rounded-full bg-[#28c840]/80" />
                      </div>
                      <span className="min-w-0 flex-1 truncate px-1.5 text-center font-mono text-[9px] sm:text-[10px] text-[#8892b0]/80">
                        {project.demo.replace("https://", "")}
                      </span>
                      <div className="flex items-center gap-1 shrink-0 text-[#16f2b3]">
                        <span className="size-1.5 rounded-full bg-[#16f2b3] animate-pulse" />
                        <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-wider">Live</span>
                      </div>
                    </div>

                    {/* Image with zoom effect */}
                    <div className="relative aspect-[16/10] w-full min-w-0 max-w-full overflow-hidden bg-[#0d1224]">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full max-w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {/* Gradient overlay on bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d1a] via-transparent to-transparent opacity-60" />

                      {/* Floating quick preview button on hover */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#16f2b3] px-4 py-2 font-mono text-xs font-bold text-[#0d1224] shadow-[0_0_20px_rgba(22,242,179,0.5)] transition-transform hover:scale-105"
                        >
                          <span>Explore Project</span>
                          <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </a>
                      </div>
                    </div>

                    {/* Stats footer bar (stacks on mobile, row on tablet/desktop) */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 border-t border-white/5 bg-[#101426]/70 px-3 py-2 font-mono text-[10px] sm:text-[11px] text-[#8892b0]">
                      <span className="text-[#16f2b3] shrink-0 font-medium">✓ Production Ready</span>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {Object.entries(project.stats).map(([k, v]) => (
                          <span key={k} className="inline-flex items-center gap-1">
                            <span className="opacity-75">{k}:</span> <strong className="text-white">{v}</strong>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#8892b0] break-words">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tools.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/5 bg-[#101426] px-2 py-0.5 sm:py-1 font-mono text-[10px] sm:text-[11px] text-[#d3d8e8] transition-colors group-hover:border-[#16f2b3]/20 break-words"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Links */}
                <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/5 pt-4">
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs text-[#8892b0] transition-colors hover:text-[#16f2b3] py-1"
                  >
                    <svg className="size-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>Source Code</span>
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#16f2b3]/40 bg-[#16f2b3]/10 px-3 py-1.5 sm:px-4 sm:py-2 font-mono text-xs font-semibold text-[#16f2b3] transition-all duration-300 hover:bg-[#16f2b3] hover:text-[#0d1224] hover:shadow-[0_0_20px_rgba(22,242,179,0.3)] shrink-0"
                  >
                    <span>Live Demo</span>
                    <svg className="size-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all projects on GitHub CTA */}
        <div className="mt-14 text-center">
          <a
            href="https://github.com/yigermaladinew97-a11y"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full items-center justify-center gap-2.5 rounded-full border border-white/10 bg-[#101426] px-5 py-3 text-xs font-mono text-[#d3d8e8] transition-all duration-300 hover:border-[#16f2b3]/50 hover:text-[#16f2b3] hover:shadow-[0_0_25px_rgba(22,242,179,0.15)] hover:-translate-y-1 sm:px-8 sm:py-3.5 sm:text-sm"
          >
            <span className="truncate">View More Projects on GitHub</span>
            <svg className="size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

