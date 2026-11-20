import { useState } from "react";
import { SectionHeader } from "./About";
import { skillsData, categories } from "../data/skillsData";

/**
 * Skills & Technologies Component
 * 
 * Features:
 * 1. Infinite marquee banner ticker displaying technical competencies
 * 2. Interactive category filtering tabs (Frontend, Backend, Database, Tools)
 * 3. Responsive grid with animated glowing hover effects
 */
export default function Skills() {
  // ─── 1. State: Active Skill Category Filter ───
  const [activeCategory, setActiveCategory] = useState("all");

  // Filter skills based on selected category tag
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
      {/* Decorative gradient section divider line */}
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Section Header */}
        <SectionHeader
          subtitle="// WHAT I CAN DO"
          title="Skills & Technologies"
          highlightWord="Skills"
        />

        {/* ─── 2. Infinite Marquee Banner (Animated Technology Ticker) ─── */}
        <div className="relative mb-16 overflow-hidden py-4">
          {/* Subtle gradient fades on left and right edges */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-[#0d1224] to-transparent sm:w-20" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-[#0d1224] to-transparent sm:w-20" />

          {/* Marquee Track (duplicating list for seamless infinite loop) */}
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

        {/* ─── 3. Category Filter Tabs ─── */}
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

        {/* ─── 4. Interactive Skills Grid ─── */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group relative flex min-h-[125px] flex-col items-center justify-center gap-3 rounded-xl border border-white/5 bg-[#101426]/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-[#16f2b3]/50 hover:bg-[#101426] hover:shadow-[0_10px_25px_rgba(22,242,179,0.1)]"
            >
              {/* Glowing dot indicator on top-right */}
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
