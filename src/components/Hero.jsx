import { useState, useEffect } from "react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

const roles = [
  "Full-Stack Developer",
  "Frontend Specialist",
  "React Developer",
  "UI/UX Enthusiast",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentRole.substring(0, displayText.length - 1)
              : currentRole.substring(0, displayText.length + 1)
          );
        },
        isDeleting ? 40 : 80
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pt-20 md:px-10"
    >
      <div className="grid w-full gap-10 md:grid-cols-2 md:gap-6 lg:gap-12">
        {/* ─── Left Column ─── */}
        <div className="flex flex-col justify-center">
          {/* Greeting */}
          <div className="mb-4 inline-flex items-center gap-2 self-start rounded-full border border-[#16f2b3]/20 bg-[#16f2b3]/5 px-4 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16f2b3] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#16f2b3]" />
            </span>
            <span className="font-mono text-xs text-[#16f2b3]">
              Available for work
            </span>
          </div>

          <h3 className="font-mono text-lg text-[#d3d8e8] md:text-xl">
            Hello, I'm
          </h3>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-[3.5rem] lg:text-6xl">
            <span className="bg-gradient-to-r from-[#16f2b3] via-[#b249f8] to-[#ff6b6b] bg-clip-text text-transparent">
              ABU SAID
            </span>
          </h1>

          {/* Typing role */}
          <div className="mt-3 flex items-center gap-1 font-mono text-lg text-[#8892b0] md:text-xl">
            <span className="text-[#b249f8]">&gt;</span>
            <span>{displayText}</span>
            <span className="animate-blink ml-0.5 inline-block h-5 w-[2px] bg-[#16f2b3]" />
          </div>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#8892b0]">
            I'm a passionate software developer specializing in building
            exceptional digital experiences. Currently focused on building
            accessible, human-centered products with modern web technologies.
          </p>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid size-10 place-items-center rounded-full border border-white/10 text-[#8892b0] transition-all duration-300 hover:border-[#16f2b3]/50 hover:text-[#16f2b3] hover:shadow-[0_0_15px_rgba(22,242,179,0.15)] hover:-translate-y-1"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#16f2b3] to-[#0ea5e9] px-6 py-3 text-sm font-semibold text-[#0d1224] transition-all duration-300 hover:shadow-[0_0_30px_rgba(22,242,179,0.3)] hover:-translate-y-0.5"
            >
              Contact Me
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-[#16f2b3]/40 px-6 py-3 text-sm text-[#16f2b3] transition-all duration-300 hover:bg-[#16f2b3]/10 hover:-translate-y-0.5"
            >
              Get Resume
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
            </a>
          </div>
        </div>

        {/* ─── Right Column: Code Editor Card ─── */}
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-lg">
            {/* Glow behind the card */}
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-[#16f2b3]/20 via-[#b249f8]/20 to-[#ff6b6b]/20 opacity-60 blur-2xl" />

            {/* The code editor */}
            <div className="gradient-border relative rounded-xl">
              <div className="rounded-xl bg-[#0a0d1a]">
                {/* Title bar */}
                <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-[#ff5f57]" />
                    <span className="size-3 rounded-full bg-[#febc2e]" />
                    <span className="size-3 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="font-mono text-xs text-[#8892b0]">
                    developer.js
                  </span>
                  <div className="flex gap-1">
                    <span className="size-1 rounded-full bg-[#8892b0]/50" />
                    <span className="size-1 rounded-full bg-[#8892b0]/50" />
                    <span className="size-1 rounded-full bg-[#8892b0]/50" />
                  </div>
                </div>

                {/* Code content */}
                <div className="p-5 font-mono text-[13px] leading-7 sm:text-sm sm:leading-8">
                  <Line n={1}>
                    <Keyword>const</Keyword> <Var>developer</Var>{" "}
                    <Op>=</Op> <Brace>{"{"}</Brace>
                  </Line>
                  <Line n={2}>
                    {"  "}name: <Str>"Abu Said"</Str>,
                  </Line>
                  <Line n={3}>
                    {"  "}role: <Str>"Full-Stack Developer"</Str>,
                  </Line>
                  <Line n={4}>
                    {"  "}skills: <Brace>[</Brace>
                    <Str>"React"</Str>, <Str>"Node.js"</Str>,
                  </Line>
                  <Line n={5}>
                    {"          "}<Str>"TypeScript"</Str>, <Str>"Python"</Str>
                    <Brace>]</Brace>,
                  </Line>
                  <Line n={6}>
                    {"  "}passion: <Str>"Building digital"</Str>
                  </Line>
                  <Line n={7}>
                    {"           "}<Op>+</Op> <Str>" experiences"</Str>,
                  </Line>
                  <Line n={8}>
                    {"  "}hardWorker: <Bool>true</Bool>,
                  </Line>
                  <Line n={9}>
                    {"  "}problemSolver: <Bool>true</Bool>,
                  </Line>
                  <Line n={10}>
                    {"  "}hireable: <Func>function</Func>
                    <Brace>()</Brace> <Brace>{"{"}</Brace>
                  </Line>
                  <Line n={11}>
                    {"    "}<Keyword>return</Keyword> <Bool>true</Bool>;
                  </Line>
                  <Line n={12}>
                    {"  "}<Brace>{"}"}</Brace>,
                  </Line>
                  <Line n={13}>
                    <Brace>{"}"}</Brace>;
                  </Line>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="font-mono text-[10px] tracking-widest text-[#8892b0]">
          SCROLL DOWN
        </span>
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-[#16f2b3]/40 p-1">
          <span className="animate-scroll-dot size-1.5 rounded-full bg-[#16f2b3]" />
        </div>
      </div>
    </section>
  );
}

/* ─── Syntax Highlighting Helper Components ─── */
function Line({ n, children }) {
  return (
    <div className="flex">
      <span className="mr-4 inline-block w-5 select-none text-right text-[#4a5568]">
        {n}
      </span>
      <span>{children}</span>
    </div>
  );
}
function Keyword({ children }) {
  return <span className="text-[#c792ea]">{children} </span>;
}
function Var({ children }) {
  return <span className="text-[#82aaff]">{children}</span>;
}
function Str({ children }) {
  return <span className="text-[#c3e88d]">{children}</span>;
}
function Bool({ children }) {
  return <span className="text-[#f78c6c]">{children}</span>;
}
function Op({ children }) {
  return <span className="text-[#89ddff]">{children}</span>;
}
function Brace({ children }) {
  return <span className="text-[#ffd700]">{children}</span>;
}
function Func({ children }) {
  return <span className="text-[#82aaff]">{children} </span>;
}

