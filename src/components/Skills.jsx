import { useState } from "react";
import { SectionHeader } from "./About";

const skillsData = [
  {
    name: "JavaScript",
    category: "frontend",
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M6 18.5c.8.9 1.8 1.4 3 1.4 1.8 0 2.9-1 2.9-2.7v-7.7H9.7v7.7c0 .7-.4 1.1-1.1 1.1-.6 0-1.1-.3-1.5-.7l-1.1.7zm7.8-1.5c.9.6 1.8 1 2.9 1 1.1 0 1.8-.5 1.8-1.3 0-.8-.6-1.2-1.8-1.7l-.7-.3c-1.8-.7-3-1.6-3-3.3 0-1.7 1.3-3 3.3-3 1.2 0 2.2.4 3 1l-.9 1.5c-.7-.5-1.4-.8-2.2-.8-1 0-1.6.5-1.6 1.1 0 .7.6 1.1 1.6 1.5l.7.3c2 .8 3.2 1.7 3.2 3.5 0 1.9-1.5 3.2-3.6 3.2-1.5 0-2.8-.5-3.7-1.3l1.1-1.7z"
          fill="#000000"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    category: "frontend",
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#3178C6" />
        <path
          d="M4.5 10.5h6v1.8H8.5v6.2H6.5v-6.2H4.5v-1.8zm8 7.3c.9.5 1.9.8 3 .8 1.1 0 1.9-.5 1.9-1.3 0-.8-.7-1.2-1.9-1.7l-.7-.3c-1.8-.7-2.9-1.6-2.9-3.2 0-1.8 1.4-3.1 3.5-3.1 1.3 0 2.4.4 3.2 1l-1 1.6c-.7-.5-1.5-.8-2.3-.8-1 0-1.6.5-1.6 1.2 0 .7.6 1.1 1.6 1.5l.7.3c2 .8 3.2 1.7 3.2 3.5 0 2-1.6 3.3-3.8 3.3-1.5 0-2.9-.5-3.8-1.3l1-1.6z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "React",
    category: "frontend",
    icon: (
      <svg className="size-8 text-[#61DAFB]" viewBox="0 0 24 24" fill="currentColor">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(90 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(150 12 12)" />
        <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    category: "frontend",
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#000000" stroke="#333333" strokeWidth="1.5" />
        <path d="M7.5 7.5v9h2.2v-5.6l6.8 7.3c.4-.3.8-.7 1.1-1.1l-7-7.6h-3.1zM14.3 7.5h2.2v6.2l-2.2-2.4v-3.8z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: (
      <svg className="size-8 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    ),
  },
  {
    name: "HTML5",
    category: "frontend",
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none">
        <path d="M2.5 1.5l1.8 19.8 7.7 2.2 7.7-2.2 1.8-19.8h-19zm14.8 4.8l-.2 2.1H7.8l.2 2.3h8.7l-.7 7.2-4.5 1.3-4.5-1.3-.3-3.4h2.2l.2 1.8 2.4.6 2.4-.6.3-3.2H6.1L5.5 6.3h11.8z" fill="#E34F26" />
      </svg>
    ),
  },
  {
    name: "CSS3",
    category: "frontend",
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none">
        <path d="M2.5 1.5l1.8 19.8 7.7 2.2 7.7-2.2 1.8-19.8h-19zm14.8 4.8l-.2 2.1H7.8l.2 2.3h8.7l-.7 7.2-4.5 1.3-4.5-1.3-.3-3.4h2.2l.2 1.8 2.4.6 2.4-.6.3-3.2H6.1L5.5 6.3h11.8z" fill="#1572B6" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    category: "backend",
    icon: (
      <svg className="size-8 text-[#5FA04E]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l9.5 5.5v11L12 24l-9.5-5.5v-11L12 2zm0 2.2L4.5 8.7v6.6L12 19.8l7.5-4.5V8.7L12 4.2z" />
        <path d="M12 7l5 3v4l-5 3-5-3v-4l5-3z" />
      </svg>
    ),
  },
  {
    name: "Express.js",
    category: "backend",
    icon: (
      <svg className="size-8 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-4v-1.5h4v1.5zm2.5-3.5h-7.5v-1.5h7.5v1.5zm0-3.5h-7.5V8h7.5v1.5z" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    category: "database",
    icon: (
      <svg className="size-8 text-[#47A248]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1.5s-6 6.8-6 12.2c0 4.2 3.1 7.8 6 8.8 2.9-1 6-4.6 6-8.8 0-5.4-6-12.2-6-12.2zm0 18.5c-.6 0-1.1-.5-1.1-1.1 0-1.7.5-6.4 1.1-8.9.6 2.5 1.1 7.2 1.1 8.9 0 .6-.5 1.1-1.1 1.1z" />
      </svg>
    ),
  },
  {
    name: "Git",
    category: "tools",
    icon: (
      <svg className="size-8 text-[#F05032]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.7 10.7L13.3 2.3a1.9 1.9 0 00-2.7 0L8.8 4.1l3.4 3.4a2.3 2.3 0 012.9 2.9l3.3 3.3a2.3 2.3 0 11-1.3 1.3l-3.1-3.1v4.8a2.3 2.3 0 11-1.9 0v-4.9a2.3 2.3 0 01-1.2-3L7.5 5.4 2.3 10.6a1.9 1.9 0 000 2.7l8.4 8.4a1.9 1.9 0 002.7 0l8.3-8.3a1.9 1.9 0 000-2.7z" />
      </svg>
    ),
  },
  {
    name: "TG Bot Development",
    category: ["backend", "tools"],
    icon: (
      <svg className="size-8" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#229ED9" />
        <path
          d="M17.5 7.2L5.4 11.9c-.83.33-.82.8-.15 1.01l3.1 0.97 7.18-4.53c.34-.21.65-.1.39.13l-5.82 5.25-.22 3.22c.32 0 .46-.15.64-.32l1.53-1.49 3.18 2.35c.59.32 1.01.16 1.16-.54l2.09-9.84c.21-.86-.33-1.25-.86-1.01z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
];

const categories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "DevOps & Tools" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skillsData
      : skillsData.filter((skill) =>
          Array.isArray(skill.category)
            ? skill.category.includes(activeCategory)
            : skill.category === activeCategory
        );

  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeader
          subtitle="// WHAT I CAN DO"
          title="Skills & Technologies"
          highlightWord="Skills"
        />

        {/* ─── Infinite Marquee Banner (Abu Said signature) ─── */}
        <div className="relative mb-16 overflow-hidden py-4">
          {/* Gradient fade on edges */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-[#0d1224] to-transparent sm:w-20" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-[#0d1224] to-transparent sm:w-20" />

          {/* Marquee Track */}
          <div className="marquee-track flex gap-4 sm:gap-6 hover:[animation-play-state:paused]">
            {[...skillsData, ...skillsData].map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="glass-card flex shrink-0 items-center gap-2.5 rounded-xl border border-white/5 bg-[#101426]/60 px-4 py-2.5 transition-all duration-300 hover:border-[#16f2b3]/40 hover:shadow-[0_0_20px_rgba(22,242,179,0.15)] sm:gap-3 sm:px-5 sm:py-3"
              >
                <div className="shrink-0">{skill.icon}</div>
                <span className="font-mono text-xs font-medium text-[#d3d8e8] sm:text-sm">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Category Filter Tabs ─── */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-all duration-300 sm:px-5 sm:py-2 sm:text-xs ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-[#16f2b3] to-[#b249f8] text-[#0d1224] font-bold shadow-[0_0_15px_rgba(22,242,179,0.3)]"
                  : "border border-white/10 bg-[#101426]/50 text-[#8892b0] hover:border-[#16f2b3]/30 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ─── Interactive Skills Grid ─── */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group relative flex min-h-[125px] flex-col items-center justify-center gap-3 rounded-xl border border-white/5 bg-[#101426]/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-[#16f2b3]/50 hover:bg-[#101426] hover:shadow-[0_10px_25px_rgba(22,242,179,0.1)]"
            >
              {/* Glowing dot on top-right */}
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#16f2b3]/0 transition-all duration-300 group-hover:bg-[#16f2b3] group-hover:shadow-[0_0_8px_#16f2b3]" />

              <div className="transition-transform duration-300 group-hover:scale-110">
                {skill.icon}
              </div>

              <span className="text-center font-mono text-xs font-medium text-[#d3d8e8] transition-colors duration-300 group-hover:text-[#16f2b3]">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

