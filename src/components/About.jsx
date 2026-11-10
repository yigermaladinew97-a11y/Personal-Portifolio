const personalData = {
  description:
    "I am a passionate and dedicated full-stack developer with a strong foundation in modern web technologies. My journey in software development started with curiosity and has evolved into a professional pursuit of building impactful digital solutions. I specialize in creating responsive, user-friendly applications using React, Next.js, Node.js, and various other cutting-edge technologies.",
  description2:
    "Beyond coding, I believe in continuous learning and staying updated with the latest industry trends. I enjoy solving complex problems and turning ideas into reality through clean, efficient code. When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.",
  details: [
    { label: "Name", value: "Yigermal Adinew" },
    { label: "Phone", value: "+251 900518670" },
    { label: "Email", value: "yigermaladinew97@gmail.com" },
    { label: "Address", value: "Arbaminch, Ethiopia" },
    { label: "Nationality", value: "Ethiopian" },
    { label: "Freelance", value: "Available", highlight: true },
  ],
  stats: [
    { number: "7+", unit: "month", label: "Experience" },
    { number: "5", label: "Projects Completed" },
    { number: "2", label: "Happy Clients" },
    { number: "0", label: "Awards Won" },
  ],
};

function SectionHeader({ subtitle, title, highlightWord }) {
  const parts = title.split(highlightWord);
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 font-mono text-xs tracking-widest text-[#16f2b3] sm:text-sm">
        {subtitle}
      </p>
      <h2 className="font-display text-2xl font-bold tracking-tight break-words sm:text-4xl md:text-5xl">
        {parts[0]}
        <span className="bg-gradient-to-r from-[#16f2b3] via-[#b249f8] to-[#ff6b6b] bg-clip-text text-transparent">
          {highlightWord}
        </span>
        {parts[1] || ""}
      </h2>
      {/* Glowing underline */}
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#16f2b3] to-[#b249f8] shadow-[0_0_12px_rgba(22,242,179,0.4)] sm:w-24" />
    </div>
  );
}

export { SectionHeader };

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeader
          subtitle="// WHO I AM"
          title="About Me"
          highlightWord="Me"
        />

        <div className="grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-20">
          {/* ─── Left: Decorative Image / Avatar Area ─── */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Glow behind */}
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-[#16f2b3]/20 via-[#b249f8]/10 to-[#ff6b6b]/20 opacity-50 blur-2xl" />

              <div className="gradient-border relative rounded-2xl">
                <div className="rounded-2xl bg-[#0a0d1a] p-5 sm:p-8 md:p-10">
                  {/* Decorative code-style avatar */}
                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex items-center gap-3 text-[#8892b0]">
                      <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#16f2b3] to-[#b249f8] text-lg font-bold text-[#0d1224]">
                        A
                      </span>
                      <div>
                        <p className="text-base font-semibold text-white">
                          Yigermal Adinew
                        </p>
                        <p className="text-xs text-[#16f2b3]">
                          @developer
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-white/5" />

                    {personalData.details.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <span className="shrink-0 text-[#8892b0]">{item.label}:</span>
                        <span
                          className={`truncate text-right ${
                            item.highlight
                              ? "rounded-full bg-[#16f2b3]/10 px-2.5 py-0.5 text-[#16f2b3]"
                              : "text-[#d3d8e8]"
                          }`}
                        >
                          {item.value}
                        </span>
                      </div>
                    ))}

                    <div className="h-px bg-white/5" />

                    {/* Mini skill bars */}
                    <div className="space-y-3">
                      {[
                        { name: "Frontend", pct: 60 },
                        { name: "Backend", pct: 20 },
                        { name: "DevOps", pct: 5 },
                      ].map((skill) => (
                        <div key={skill.name}>
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="text-[#d3d8e8]">
                              {skill.name}
                            </span>
                            <span className="text-[#16f2b3]">
                              {skill.pct}%
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#16f2b3] to-[#b249f8] transition-all duration-1000"
                              style={{ width: `${skill.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Right: Bio Text & Stats ─── */}
          <div className="flex flex-col justify-center">
            <h3 className="mb-4 font-display text-xl font-semibold text-white sm:text-2xl">
              A passionate developer building{" "}
              <span className="text-[#16f2b3]">digital experiences</span>
            </h3>

            <p className="text-base leading-relaxed text-[#8892b0]">
              {personalData.description}
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#8892b0]">
              {personalData.description2}
            </p>

            {/* Stats Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {personalData.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card group rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1"
                >
                  <p className="flex min-h-9 flex-col items-center justify-center gap-1 font-display font-bold leading-none text-[#16f2b3]">
                    <span className="text-2xl sm:text-3xl">{stat.number}</span>
                    {stat.unit && (
                      <span className="font-sans text-[11px] font-normal leading-tight text-[#8892b0]">
                        {stat.unit}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-[#8892b0]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Download CV button */}
            <div className="mt-8">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-[#16f2b3]/40 px-6 py-3 text-sm text-[#16f2b3] transition-all duration-300 hover:bg-[#16f2b3]/10 hover:-translate-y-0.5"
              >
                <svg
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

