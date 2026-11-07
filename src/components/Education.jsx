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

const certifications = [
  {
    title: "EthioCoders - Web Programming",
    issuer: "5 Million Ethiopian Coders Initiative (Ethiopia)",
    year: "2024",
    link: "https://ethiocoders.et",
    idCode: "ETH-CODERS-2024",
  },
  {
    title: "Meta Front-End Developer Specialization",
    issuer: "Meta / Coursera",
    year: "2023",
    link: "#",
    idCode: "META-FED-99214",
  },
  {
    title: "Professional Scrum Master (PSM I)",
    issuer: "Scrum.org",
    year: "2023",
    link: "#",
    idCode: "PSM-01928",
  },
  {
    title: "MongoDB Certified Developer Associate",
    issuer: "MongoDB University",
    year: "2022",
    link: "#",
    idCode: "MDB-DEV-4410",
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
                className="glass-card group relative rounded-2xl border border-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#16f2b3]/40 hover:shadow-[0_10px_30px_rgba(22,242,179,0.1)] sm:p-7"
              >
                {/* Header row with Icon, duration, and grade */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="grid size-12 place-items-center rounded-xl border border-white/10 bg-[#101426] transition-transform duration-300 group-hover:scale-110">
                      {edu.icon}
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#16f2b3] sm:text-xl">
                        {edu.title}
                      </h4>
                      <p className="font-mono text-xs text-[#b249f8]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-[#16f2b3]/30 bg-[#16f2b3]/10 px-3 py-1 font-mono text-xs text-[#16f2b3]">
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

          {/* ─── Right Column: Professional Certifications ─── */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-lg font-semibold text-white flex items-center gap-2">
              <span className="text-[#b249f8]">{"<"}</span>
              Certifications & Badges
              <span className="text-[#b249f8]">{">"}</span>
            </h3>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="glass-card group rounded-xl border border-white/5 p-5 transition-all duration-300 hover:border-[#b249f8]/40 hover:bg-[#101426] hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <h4 className="font-display text-base font-semibold text-white group-hover:text-[#16f2b3] transition-colors">
                        {cert.title}
                      </h4>
                      <p className="font-mono text-xs text-[#8892b0]">
                        {cert.issuer}
                      </p>
                      <p className="font-mono text-[10px] text-[#55607a]">
                        Credential ID: {cert.idCode}
                      </p>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#16f2b3]">
                      {cert.year}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <a
                      href={cert.link}
                      target={cert.link !== "#" ? "_blank" : undefined}
                      rel={cert.link !== "#" ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#b249f8] group-hover:text-[#16f2b3] transition-colors"
                    >
                      Verify Credential
                      <svg className="size-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick stats highlight box */}
            <div className="gradient-border rounded-xl">
              <div className="rounded-xl bg-[#0a0d1a] p-6 text-center space-y-2">
                <p className="font-mono text-xs text-[#16f2b3] uppercase tracking-wider">
                  Always Learning
                </p>
                <p className="text-sm text-[#8892b0]">
                  Over <strong className="text-white">1,500+ hours</strong> invested in computer science fundamentals, full-stack architectures, and cloud certifications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

