import { useState } from "react";
import { SectionHeader } from "./About";

const projectsData = [
  {
    id: 1,
    title: "DevNexus — Team Collaboration & Code Space",
    category: "fullstack",
    type: "FULL-STACK PLATFORM",
    description:
      "A real-time workspace for distributed developer teams featuring live collaborative code editing, threaded architectural discussions, automated review bots, and integrated CI/CD webhooks.",
    tools: ["React", "Next.js", "Node.js", "Socket.io", "PostgreSQL", "Tailwind CSS"],
    role: "Full-Stack Engineer",
    code: "https://github.com/",
    demo: "https://example.com/",
    featured: true,
    stats: { users: "10k+", stars: "1.2k" },
    gradient: "from-[#16f2b3]/20 via-[#b249f8]/10 to-[#ff6b6b]/10",
  },
  {
    id: 2,
    title: "PromptPulse — AI Workflow Orchestrator",
    category: "ai",
    type: "AI & CLOUD APP",
    description:
      "An enterprise LLM orchestration tool designed to evaluate, compare, and benchmark prompt pipelines across OpenAI, Anthropic, and Gemini models with latency and token cost analytics.",
    tools: ["TypeScript", "React", "Python", "FastAPI", "Redis", "Vector DB"],
    role: "Lead Architect",
    code: "https://github.com/",
    demo: "https://example.com/",
    featured: true,
    stats: { queries: "2M+", latency: "140ms" },
    gradient: "from-[#b249f8]/20 via-[#ff6b6b]/15 to-[#16f2b3]/10",
  },
  {
    id: 3,
    title: "CryptoPulse — Real-Time Market Terminal",
    category: "frontend",
    type: "FINTECH DASHBOARD",
    description:
      "High-frequency cryptocurrency market tracker displaying streaming order books, Candlestick charting, portfolio balancing algorithms, and instant trade alerts via WebSockets.",
    tools: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "WebSocket API"],
    role: "Frontend Specialist",
    code: "https://github.com/",
    demo: "https://example.com/",
    featured: false,
    stats: { pairs: "500+", uptime: "99.9%" },
    gradient: "from-[#0ea5e9]/20 via-[#16f2b3]/15 to-[#b249f8]/10",
  },
  {
    id: 4,
    title: "ShopSphere — Headless E-Commerce Suite",
    category: "fullstack",
    type: "HEADLESS COMMERCE",
    description:
      "Modern e-commerce platform built on headless microservices with sub-second page transitions, Stripe checkout integration, Algolia instant search, and a self-hosted admin inventory panel.",
    tools: ["Next.js", "Express.js", "MongoDB", "Stripe API", "AWS S3", "Docker"],
    role: "Full-Stack Developer",
    code: "https://github.com/",
    demo: "https://example.com/",
    featured: false,
    stats: { transactions: "$500k+", orders: "25k" },
    gradient: "from-[#ff6b6b]/20 via-[#b249f8]/15 to-[#16f2b3]/10",
  },
];

const filterCategories = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "ai", label: "AI & Cloud" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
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

        {/* ─── Projects Grid ─── */}
        <div className="grid gap-8 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="gradient-border group relative rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[#0a0d1a] p-5 sm:p-8">
                <div>
                  {/* Top bar with terminal dots & project tag */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="size-2.5 rounded-full bg-[#febc2e]" />
                      <span className="size-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-2 font-mono text-xs text-[#8892b0]">
                        project_0{index + 1}.tsx
                      </span>
                    </div>

                    <span className="rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#16f2b3]">
                      {project.type}
                    </span>
                  </div>

                  {/* Title & Role */}
                  <div className="mt-5">
                    <h3 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#16f2b3] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#b249f8]">
                      Role: {project.role}
                    </p>
                  </div>

                  {/* Project Graphic / Mockup Card */}
                  <div className={`mt-5 rounded-xl border border-white/5 bg-gradient-to-br ${project.gradient} p-4 backdrop-blur-sm`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg bg-[#0d1224]/80 p-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-[#d3d8e8]">
                        <span className="size-2 rounded-full bg-[#16f2b3] animate-pulse" />
                        <span>System Status:</span>
                        <span className="text-[#16f2b3]">Production Live</span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#8892b0]">
                        {Object.entries(project.stats).map(([k, v]) => (
                          <span key={k}>
                            {k}: <strong className="text-white">{v}</strong>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-sm leading-relaxed text-[#8892b0]">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tools.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/5 bg-[#101426] px-2.5 py-1 font-mono text-[11px] text-[#d3d8e8] transition-colors group-hover:border-[#16f2b3]/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Links */}
                <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-5">
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#8892b0] transition-colors hover:text-[#16f2b3]"
                  >
                    <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Source Code
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#16f2b3]/40 bg-[#16f2b3]/10 px-4 py-2 font-mono text-xs font-semibold text-[#16f2b3] transition-all duration-300 hover:bg-[#16f2b3] hover:text-[#0d1224] hover:shadow-[0_0_20px_rgba(22,242,179,0.3)]"
                  >
                    Live Demo
                    <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            href="https://github.com/"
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

