import { SectionHeader } from "./About";

const educationList = [
  {
    id: 1,
    title: "B.Sc. in Software Engineering",
    institution: "Arba Minch University (AMU) - Institute of Technology",
    duration: "2023 - Present (Expected 2028)",
    grade: "3rd Year Undergraduate (5-Year Program)",
    description:
      "Undergraduate engineering coursework in Object-Oriented Programming, Data Structures & Algorithms, Software Design & Architecture, Database Management Systems, Operating Systems, and Full-Stack Web Development.",
    badges: ["AMiT Institute of Technology", "3rd Year Engineering Student", "Software Architecture"],
    icon: (
      <svg className="size-6 text-[#16f2b3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14v7" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Self-Directed Full-Stack Engineering Roadmap",
    institution: "Independent Learning & Online Courses",
    duration: "2024 - Present",
    grade: "Self-Paced Specialization",
    description:
      "Actively mastering modern full-stack web development alongside university coursework through dedicated self-study, comprehensive online courses, and building real-world projects with React, Node.js, Express, and databases.",
    badges: ["Continuous Learning", "Self-Taught Stack", "Project-Based"],
    icon: (
      <svg className="size-6 text-[#b249f8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Secondary & Preparatory School Certificate",
    institution: "High School (Natural Science Stream)",
    duration: "2019 - 2023",
    grade: "Natural Science Stream",
    description:
      "Completed secondary education focused on Mathematics, Physics, and foundational sciences, developing the strong analytical thinking and quantitative reasoning that led to university admission in Software Engineering.",
    badges: ["Natural Science Stream", "STEM Foundation", "University Entrance"],
    icon: (
      <svg className="size-6 text-[#ff6b6b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
];

const featuredCertification = {
  title: "EthioCoders — Web Programming",
  issuer: "5 Million Ethiopian Coders Initiative",
  partner: "Ministry of Innovation & Technology (MInT) & Udacity",
  year: "2024",
  link: "https://ethiocoders.et",
  idCode: "ETH-CODERS-2024",
  skillsCovered: [
    "HTML5 & Semantic Web",
    "Modern CSS3 & Responsive Layouts",
    "JavaScript Programming & DOM APIs",
    "Git & GitHub Workflows",
  ],
};

const activeTracks = [
  {
    title: "Full-Stack React & Next.js",
    focus: "Modern Components, APIs & Tailwind CSS",
    status: "Active Practice",
  },
  {
    title: "Telegram Bot Development",
    focus: "Node.js, Express & Bot Automation",
    status: "In Production",
  },
  {
    title: "JavaScript & Problem Solving",
    focus: "Data Structures & Practical Algorithms",
    status: "Continuous",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-20 md:py-28">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeader
          subtitle="// MY QUALIFICATIONS"
          title="Education & Credentials"
          highlightWord="Credentials"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ─── Left Column: Degree Programs ─── */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-lg font-semibold text-white flex items-center gap-2">
              <span className="text-[#16f2b3]">{"<"}</span>
              Academic Degrees
              <span className="text-[#16f2b3]">{">"}</span>
            </h3>

            {educationList.map((edu) => (
              <div
                key={edu.id}
                className="glass-card group relative rounded-2xl border border-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#16f2b3]/40 hover:shadow-[0_10px_30px_rgba(22,242,179,0.1)] sm:p-7"
              >
                {/* Header row with Icon, duration, and grade */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3">
                    <div className="grid size-11 sm:size-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#101426] transition-transform duration-300 group-hover:scale-110">
                      {edu.icon}
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-white transition-colors duration-300 group-hover:text-[#16f2b3] sm:text-xl">
                        {edu.title}
                      </h4>
                      <p className="font-mono text-xs text-[#b249f8]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <span className="self-start sm:self-auto shrink-0 rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 px-3 py-1 font-mono text-xs text-[#16f2b3]">
                    {edu.duration}
                  </span>
                </div>

                {/* Grade / Honor highlight */}
                <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#d3d8e8]">
                  <span className="size-1.5 rounded-full bg-[#16f2b3]" />
                  <span>Result:</span>
                  <span className="font-semibold text-white">{edu.grade}</span>
                </div>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-[#8892b0]">
                  {edu.description}
                </p>

                {/* Badges */}
                <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-white/5">
                  {edu.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md border border-white/5 bg-[#101426] px-2.5 py-1 font-mono text-[11px] text-[#8892b0]"
                    >
                      ★ {badge}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ─── Right Column: Featured Credential & Continuous Growth ─── */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-lg font-semibold text-white flex items-center gap-2">
              <span className="text-[#b249f8]">{"<"}</span>
              Featured Credential & Growth
              <span className="text-[#b249f8]">{">"}</span>
            </h3>

            {/* EthioCoders Featured Showcase Card */}
            <div className="glass-card group relative rounded-2xl border border-[#16f2b3]/30 bg-[#101426]/90 p-5 transition-all duration-300 hover:border-[#16f2b3]/60 hover:shadow-[0_10px_35px_rgba(22,242,179,0.15)] sm:p-7">
              {/* Glowing highlight indicator */}
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#16f2b3] to-transparent" />

              {/* Header row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-[#16f2b3]/30 bg-[#16f2b3]/10 text-[#16f2b3]">
                    <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </span>
                  <div>
                    <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-[#16f2b3]">
                      Verified Credential
                    </span>
                    <h4 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#16f2b3] sm:text-lg">
                      {featuredCertification.title}
                    </h4>
                  </div>
                </div>

                <span className="shrink-0 rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 px-2.5 py-1 font-mono text-xs text-[#16f2b3]">
                  {featuredCertification.year}
                </span>
              </div>

              {/* Issuer info */}
              <div className="mt-3 space-y-0.5">
                <p className="font-mono text-xs font-medium text-[#d3d8e8]">
                  {featuredCertification.issuer}
                </p>
                <p className="font-mono text-[11px] text-[#8892b0]">
                  {featuredCertification.partner}
                </p>
                <p className="font-mono text-[10px] text-[#55607a]">
                  Credential ID: {featuredCertification.idCode}
                </p>
              </div>

              {/* Competencies Badges */}
              <div className="mt-4 pt-3 border-t border-white/5">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#8892b0]">
                  Competencies Validated
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {featuredCertification.skillsCovered.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/5 bg-[#0a0d1a] px-2.5 py-1 font-mono text-[11px] text-[#d3d8e8]"
                    >
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verify button */}
              <div className="mt-5 flex items-center justify-between pt-3 border-t border-white/5">
                <span className="font-mono text-[11px] text-[#8892b0]">
                  Ethiopia Coders Program
                </span>
                <a
                  href={featuredCertification.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#16f2b3]/40 bg-[#16f2b3]/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#16f2b3] transition-all duration-300 hover:bg-[#16f2b3] hover:text-[#0d1224] hover:shadow-[0_0_15px_rgba(22,242,179,0.3)]"
                >
                  Verify Credential
                  <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Continuous Learning Card */}
            <div className="glass-card rounded-2xl border border-white/5 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-semibold text-white flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#b249f8] animate-pulse" />
                  Active Learning & Focus Areas
                </h4>
                <span className="font-mono text-[10px] uppercase text-[#b249f8]">
                  Ongoing
                </span>
              </div>

              <div className="space-y-2.5">
                {activeTracks.map((track) => (
                  <div
                    key={track.title}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-[#0a0d1a] p-3 transition-colors hover:border-white/10"
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold text-white">
                        {track.title}
                      </p>
                      <p className="font-mono text-[11px] text-[#8892b0]">
                        {track.focus}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#16f2b3]">
                      {track.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stats highlight box */}
            <div className="gradient-border rounded-xl">
              <div className="rounded-xl bg-[#0a0d1a] p-5 text-center space-y-2">
                <p className="font-mono text-xs text-[#16f2b3] uppercase tracking-wider">
                  Continuous Growth
                </p>
                <p className="text-sm leading-relaxed text-[#8892b0]">
                  Committed to daily coding practice, building real-world projects, and continuously expanding modern full-stack development expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

