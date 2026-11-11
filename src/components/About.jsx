import portrait from "../assets/yigermal-adinew.jpg";

const personalData = {
  description:
    "I am a passionate and dedicated full-stack developer with a strong foundation in modern web technologies. My journey in software development started with curiosity and has evolved into a professional pursuit of building impactful digital solutions. I specialize in creating responsive, user-friendly applications using React, Next.js, Node.js, and various other cutting-edge technologies.",
  description2:
    "Beyond coding, I believe in continuous learning and staying updated with the latest industry trends. I enjoy solving complex problems and turning ideas into reality through clean, efficient code. When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.",
  details: [
    { label: "Name", value: "Yigermal Adinew" },
    { label: "Phone", value: "+251 900518670", href: "tel:+251900518670" },
    { label: "Email", value: "yigermaladinew97@gmail.com", href: "mailto:yigermaladinew97@gmail.com" },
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
          {/* ─── Left: Decorative Interactive Developer Card ─── */}
          <div className="flex items-center justify-center">
            <div className="group relative w-full max-w-md">
              {/* Glow behind - expands and intensifies on hover */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#16f2b3]/25 via-[#b249f8]/20 to-[#ff6b6b]/20 opacity-40 blur-2xl transition-all duration-700 group-hover:scale-105 group-hover:opacity-80 group-hover:blur-3xl" />

              <div className="gradient-border relative rounded-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_50px_rgba(22,242,179,0.22)]">
                <div className="overflow-hidden rounded-2xl bg-[#0a0d1a] p-5 sm:p-8">
                  {/* Top terminal window header */}
                  <div className="mb-5 flex items-center justify-between border-b border-white/5 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-[#ff5f57] transition-transform duration-300 group-hover:scale-110" />
                      <span className="size-2.5 rounded-full bg-[#febc2e] transition-transform duration-300 group-hover:scale-110" />
                      <span className="size-2.5 rounded-full bg-[#28c840] transition-transform duration-300 group-hover:scale-110" />
                      <span className="ml-2 font-mono text-[11px] text-[#8892b0]">
                        developer.config.json
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#16f2b3] transition-all duration-300 group-hover:shadow-[0_0_12px_rgba(22,242,179,0.4)]">
                      <span className="size-1.5 rounded-full bg-[#16f2b3] animate-pulse" />
                      <span>ONLINE</span>
                    </div>
                  </div>

                  {/* Decorative code-style avatar & title */}
                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex items-center gap-3.5">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#16f2b3]/50 transition-all duration-500 group-hover:scale-110 group-hover:ring-[#16f2b3] group-hover:shadow-[0_0_20px_rgba(22,242,179,0.6)]">
                        <img
                          src={portrait}
                          alt="Yigermal Adinew"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div>
                        <p className="text-base font-semibold text-white transition-colors duration-300 group-hover:text-[#16f2b3]">
                          Yigermal Adinew
                        </p>
                        <p className="text-xs text-[#8892b0] transition-colors duration-300 group-hover:text-white">
                          <span className="text-[#16f2b3]">@developer</span> · Full-Stack
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-white/5" />

                    {/* Details rows with interactive hover state */}
                    <div className="space-y-1.5">
                      {personalData.details.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-xs transition-all duration-200 hover:bg-white/[0.05] sm:text-sm"
                        >
                          <span className="shrink-0 text-[#8892b0]">{item.label}:</span>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="truncate font-mono text-white transition-colors duration-200 hover:text-[#16f2b3] hover:underline"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <span
                              className={`truncate text-right transition-all duration-300 ${
                                item.highlight
                                  ? "rounded-full bg-[#16f2b3]/10 px-2.5 py-0.5 text-[#16f2b3] group-hover:bg-[#16f2b3] group-hover:text-[#0d1224] group-hover:font-bold group-hover:shadow-[0_0_15px_rgba(22,242,179,0.5)]"
                                  : "text-[#d3d8e8]"
                              }`}
                            >
                              {item.value}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="h-px bg-white/5" />

                    {/* Mini skill bars - glows on card hover */}
                    <div className="space-y-3 pt-1">
                      {[
                        { name: "Frontend (React / Next.js)", pct: 85 },
                        { name: "Backend & APIs (Node.js)", pct: 75 },
                        { name: "Telegram Bot Engineering", pct: 80 },
                      ].map((skill) => (
                        <div key={skill.name}>
                          <div className="mb-1 flex justify-between text-xs font-mono">
                            <span className="text-[#d3d8e8] transition-colors duration-200 group-hover:text-white">
                              {skill.name}
                            </span>
                            <span className="font-semibold text-[#16f2b3] transition-all duration-300 group-hover:scale-105">
                              {skill.pct}%
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#16f2b3] via-[#b249f8] to-[#ff6b6b] transition-all duration-700 group-hover:shadow-[0_0_12px_rgba(22,242,179,0.8)]"
                              style={{ width: `${skill.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Interactive footer action pill on hover */}
                    <div className="pt-2">
                      <a
                        href="#contact"
                        className="flex w-full items-center justify-between rounded-xl border border-white/5 bg-[#101426]/70 px-3.5 py-2 text-xs font-mono text-[#8892b0] transition-all duration-300 group-hover:border-[#16f2b3]/40 group-hover:bg-[#16f2b3]/10 group-hover:text-[#16f2b3]"
                      >
                        <span className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-[#16f2b3]" />
                          <span>Status: Ready to collaborate</span>
                        </span>
                        <span className="font-bold opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                          Let's Talk &rarr;
                        </span>
                      </a>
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

