import { useState, useEffect } from "react";
import portrait from "../assets/yigermal-adinew.jpg";
import { personalData } from "../data/personalData";

/**
 * Hero Section Component
 * 
 * Features:
 * 1. Animated Typewriter effect looping through developer specializations
 * 2. Neon gradient title and social links
 * 3. Featured 3D portrait card with floating status badge
 */
export default function Hero() {
  // ─── 1. State: Animated Typewriter Effect ───
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // ─── 2. Effect: Typing & Deleting Loop ───
  useEffect(() => {
    const roles = personalData.roles;
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      // Pause at full word before deleting
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      // Move to next role once deleted
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      // Step character typing or deleting speed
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
        {/* ─── Left Column: Introduction & Call-to-Actions ─── */}
        <div className="flex flex-col justify-center">
          {/* Availability Status Badge */}
          <div className="mb-4 inline-flex items-center gap-2 self-start rounded-full border border-[#16f2b3]/20 bg-[#16f2b3]/5 px-4 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16f2b3] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#16f2b3]" />
            </span>
            <span className="font-mono text-xs text-[#16f2b3]">
              {personalData.greeting}
            </span>
          </div>

          <h3 className="font-mono text-lg text-[#d3d8e8] md:text-xl">
            Hello, I'm
          </h3>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight break-words sm:text-5xl md:text-[3.5rem] lg:text-6xl">
            <span className="bg-gradient-to-r from-[#16f2b3] via-[#b249f8] to-[#ff6b6b] bg-clip-text text-transparent">
              {personalData.name.toUpperCase()}
            </span>
          </h1>

          {/* Dynamic Typewriter Terminal Display */}
          <div className="mt-3 flex items-center gap-1 font-mono text-base text-[#8892b0] sm:text-lg md:text-xl">
            <span className="text-[#b249f8]">&gt;</span>
            <span className="break-words">{displayText}</span>
            <span className="animate-blink ml-0.5 inline-block h-5 w-[2px] bg-[#16f2b3]" />
          </div>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#8892b0] sm:text-base">
            I'm a passionate software developer specializing in building
            exceptional digital experiences. Currently focused on building
            accessible, human-centered products with modern web technologies.
          </p>

          {/* Social Profiles */}
          <div className="mt-8 flex items-center gap-4">
            {personalData.socialLinks.map((social) => (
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

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#16f2b3] to-[#0ea5e9] px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-semibold text-[#0d1224] transition-all duration-300 hover:shadow-[0_0_30px_rgba(22,242,179,0.3)] hover:-translate-y-0.5"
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
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#16f2b3]/40 px-5 py-2.5 sm:px-6 sm:py-3 text-sm text-[#16f2b3] transition-all duration-300 hover:bg-[#16f2b3]/10 hover:-translate-y-0.5"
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

        {/* ─── Right Column: Featured Portrait Card ─── */}
        <div className="flex items-center justify-center">
          <div className="relative mx-auto w-full max-w-md py-6 sm:py-10">
            {/* Ambient Glow */}
            <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-[#16f2b3]/30 via-[#b249f8]/30 to-[#ff6b6b]/30 blur-3xl" />

            {/* Glowing Border Card */}
            <div className="relative rounded-[2rem] bg-gradient-to-br from-[#16f2b3] via-[#b249f8] to-[#ff6b6b] p-[1px] shadow-[0_24px_90px_rgba(178,73,248,0.2)] transition-transform duration-300 ease-out hover:scale-[1.03] motion-reduce:transition-none">
              <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-[#0a0d1a] p-2">
                <img
                  src={portrait}
                  alt={personalData.name}
                  className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[center_35%]"
                />
                {/* Overlay Card Caption */}
                <div className="absolute inset-x-2 bottom-2 rounded-b-[1.6rem] bg-gradient-to-t from-[#080b16]/95 via-[#080b16]/55 to-transparent px-6 pb-6 pt-24 sm:px-8 sm:pb-8">
                  <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#16f2b3]/30 bg-[#0d1224]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#16f2b3] backdrop-blur-sm">
                    <span className="size-1.5 rounded-full bg-[#16f2b3] shadow-[0_0_10px_#16f2b3]" />
                    Developer · Creator
                  </span>
                  <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {personalData.name}
                  </p>
                  <p className="mt-1 font-mono text-xs text-white/65 sm:text-sm">
                    Building thoughtful digital experiences
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Live Status Pill */}
            <div className="absolute right-2 top-4 rounded-xl border border-white/10 bg-[#11172b]/90 px-3 py-2 shadow-xl backdrop-blur-md sm:-right-4 sm:top-12 sm:rounded-2xl sm:px-4 sm:py-3">
              <p className="font-mono text-[9px] uppercase tracking-widest text-[#8892b0] sm:text-[10px]">
                Currently
              </p>
              <p className="mt-0.5 text-xs font-medium text-white sm:mt-1 sm:text-sm">
                Creating for the web
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
