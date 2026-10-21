import { SectionHeader } from "./About";

const experiences = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    company: "TechNova Solutions",
    location: "Remote / New York",
    duration: "Jan 2024 - Present",
    type: "Full-Time",
    description:
      "Led the core product team building high-concurrency microservices and client-facing web applications. Improved page load times by 42% through code-splitting and Redis caching.",
    skills: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "Apex Digital Systems",
    location: "San Francisco, CA",
    duration: "Mar 2022 - Dec 2023",
    type: "Full-Time",
    description:
      "Architected responsive dashboard interfaces, integrated third-party payment gateways, and established CI/CD automated test pipelines with 90%+ code coverage.",
    skills: ["React", "Express.js", "Tailwind CSS", "MongoDB", "AWS", "Jest"],
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "PixelCraft Agency",
    location: "Remote",
    duration: "Jun 2020 - Feb 2022",
    type: "Contract",
    description:
      "Built bespoke web platforms and client portals for high-growth tech startups. Collaborated closely with UI/UX designers to translate Figma mockups into pixel-perfect React code.",
    skills: ["JavaScript", "React", "HTML5/CSS3", "Git", "REST APIs"],
  },
  {
    id: 4,
    title: "Junior Web Developer",
    company: "CodeSphere Labs",
    location: "Remote",
    duration: "Jan 2019 - May 2020",
    type: "Internship & Junior",
    description:
      "Developed responsive landing pages, handled API integrations, and contributed to open-source developer toolkits used by the internal engineering department.",
    skills: ["JavaScript", "Bootstrap", "Git", "Node.js", "MySQL"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeader
          subtitle="// WHAT I'VE DONE"
          title="Work Experience"
          highlightWord="Experience"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ─── Left Column: Cyberpunk Developer Illustration ─── */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-center">
            <div className="sticky top-28">
              <div className="relative">
                {/* Ambient glow behind illustration */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#16f2b3]/20 via-[#b249f8]/20 to-[#ff6b6b]/15 opacity-60 blur-3xl" />

                <div className="gradient-border relative rounded-2xl">
                  <div className="overflow-hidden rounded-2xl bg-[#0a0d1a] p-8">
                    {/* Header bar */}
                    <div className="mb-6 flex items-center justify-between border-b border-white/5 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="size-3 rounded-full bg-[#ff5f57]" />
                        <span className="size-3 rounded-full bg-[#febc2e]" />
                        <span className="size-3 rounded-full bg-[#28c840]" />
                      </div>
                      <span className="font-mono text-xs text-[#16f2b3]">
                        career-trajectory.log
                      </span>
                    </div>

                    {/* Tech Graphic */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#8892b0]">01</span>
                        <div className="h-2 flex-1 rounded-full bg-white/5">
                          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#16f2b3] to-[#b249f8]" />
                        </div>
                        <span className="font-mono text-xs text-[#16f2b3]">Active</span>
                      </div>

                      <div className="rounded-xl border border-white/5 bg-[#101426]/80 p-5">
                        <p className="font-mono text-xs text-[#b249f8]">
                          const career = &#123;
                        </p>
                        <p className="font-mono text-xs text-[#d3d8e8] pl-4">
                          status: <span className="text-[#c3e88d]">"Constantly Building"</span>,
                        </p>
                        <p className="font-mono text-xs text-[#d3d8e8] pl-4">
                          impact: <span className="text-[#c3e88d]">"Scalable & Resilient"</span>,
                        </p>
                        <p className="font-mono text-xs text-[#d3d8e8] pl-4">
                          mindset: <span className="text-[#c3e88d]">"Lifelong Learning"</span>
                        </p>
                        <p className="font-mono text-xs text-[#b249f8]">&#125;;</p>
                      </div>

                      <div className="flex justify-between rounded-lg border border-[#16f2b3]/20 bg-[#16f2b3]/5 p-4 font-mono text-xs text-[#d3d8e8]">
                        <div>
                          <p className="text-[#8892b0]">Total Experience</p>
                          <p className="text-base font-bold text-[#16f2b3]">5+ Years</p>
                        </div>
                        <div className="border-l border-white/10 pl-4">
                          <p className="text-[#8892b0]">Specialty</p>
                          <p className="text-base font-bold text-[#b249f8]">Full-Stack</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Right Column: Timeline Cards ─── */}
          <div className="lg:col-span-7">
            <div className="relative space-y-6">
              {/* Vertical timeline connector line */}
              <div className="absolute bottom-4 left-6 top-4 hidden w-[2px] bg-gradient-to-b from-[#16f2b3] via-[#b249f8] to-transparent sm:block" />

              {experiences.map((exp, idx) => (
                <div key={exp.id} className="relative sm:pl-16">
                  {/* Timeline Glowing Node */}
                  <div className="absolute left-[17px] top-7 hidden size-4 items-center justify-center rounded-full border-2 border-[#16f2b3] bg-[#0d1224] shadow-[0_0_12px_#16f2b3] sm:flex">
                    <span className="size-1.5 rounded-full bg-[#16f2b3]" />
                  </div>

                  {/* Experience Card */}
                  <div className="glass-card group relative rounded-2xl border border-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#16f2b3]/40 hover:shadow-[0_10px_30px_rgba(22,242,179,0.1)] sm:p-7">
                    {/* Top row: Duration + Type */}
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 px-3 py-1 font-mono text-xs text-[#16f2b3]">
                        <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {exp.duration}
                      </span>
                      <span className="font-mono text-xs text-[#8892b0]">
                        {exp.type} • {exp.location}
                      </span>
                    </div>

                    {/* Role & Company */}
                    <h3 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#16f2b3] sm:text-2xl">
                      {exp.title}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-[#b249f8]">
                      @ {exp.company}
                    </p>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-relaxed text-[#8892b0]">
                      {exp.description}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="mt-5 flex flex-wrap gap-2 pt-2 border-t border-white/5">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/5 bg-[#101426] px-2.5 py-1 font-mono text-[11px] text-[#d3d8e8] transition-colors group-hover:border-[#16f2b3]/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

