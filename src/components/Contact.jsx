import { useState } from "react";
import { SectionHeader } from "./About";

const contactDetails = [
  {
    label: "Email Address",
    value: "abusaid@example.com",
    href: "mailto:abusaid@example.com",
    icon: (
      <svg className="size-5 text-[#16f2b3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Phone / WhatsApp",
    value: "+1 (234) 567-890",
    href: "tel:+1234567890",
    icon: (
      <svg className="size-5 text-[#b249f8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: "Current Location",
    value: "Dhaka, Bangladesh (Open to Relocation & Remote)",
    href: null,
    icon: (
      <svg className="size-5 text-[#ff6b6b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const socialProfiles = [
  {
    name: "GitHub",
    href: "https://github.com/",
    icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/",
    icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    href: "https://twitter.com/",
    icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/",
    icon: (
      <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ submitted: false, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({
        submitted: true,
        message: "Thank you! Your message has been prepared. Looking forward to speaking with you!",
      });
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:abusaid@example.com?subject=${subject}&body=${body}`;
    }, 600);
  };

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeader
          subtitle="// GET IN TOUCH"
          title="Contact With Me"
          highlightWord="Me"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ─── Left Column: Interactive Contact Form ─── */}
          <div className="lg:col-span-7">
            <div className="gradient-border relative rounded-2xl">
              <div className="rounded-2xl bg-[#0a0d1a] p-6 sm:p-10">
                <div className="mb-6 flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-[#ff5f57]" />
                    <span className="size-3 rounded-full bg-[#febc2e]" />
                    <span className="size-3 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="font-mono text-xs text-[#16f2b3]">
                    send_message.sh
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Let's Build Something <span className="text-[#16f2b3]">Extraordinary</span>
                </h3>
                <p className="mt-2 text-sm text-[#8892b0]">
                  If you have a project that needs technical direction, a full-time role to fill, or just want to connect, send a message!
                </p>

                {status.submitted ? (
                  <div className="mt-8 rounded-xl border border-[#16f2b3]/40 bg-[#16f2b3]/10 p-6 text-center">
                    <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full bg-[#16f2b3] text-[#0d1224]">
                      <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="font-display text-lg font-bold text-white">
                      Message Prepared!
                    </h4>
                    <p className="mt-1 text-sm text-[#d3d8e8]">{status.message}</p>
                    <button
                      type="button"
                      onClick={() => setStatus({ submitted: false, message: "" })}
                      className="mt-5 rounded-full border border-[#16f2b3]/40 px-5 py-2 font-mono text-xs text-[#16f2b3] hover:bg-[#16f2b3]/10"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                      <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#d3d8e8]">
                        Your Name <span className="text-[#16f2b3]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-white/10 bg-[#101426] px-4 py-3.5 font-mono text-sm text-white placeholder-[#4a5568] outline-none transition-all duration-300 focus:border-[#16f2b3] focus:shadow-[0_0_15px_rgba(22,242,179,0.2)]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#d3d8e8]">
                        Your Email <span className="text-[#16f2b3]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-white/10 bg-[#101426] px-4 py-3.5 font-mono text-sm text-white placeholder-[#4a5568] outline-none transition-all duration-300 focus:border-[#16f2b3] focus:shadow-[0_0_15px_rgba(22,242,179,0.2)]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#d3d8e8]">
                        Your Message <span className="text-[#16f2b3]">*</span>
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your project, idea, or role..."
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#101426] px-4 py-3.5 font-mono text-sm text-white placeholder-[#4a5568] outline-none transition-all duration-300 focus:border-[#16f2b3] focus:shadow-[0_0_15px_rgba(22,242,179,0.2)]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#16f2b3] via-[#b249f8] to-[#ff6b6b] p-[1px] transition-all duration-300 hover:shadow-[0_0_30px_rgba(22,242,179,0.3)] hover:-translate-y-0.5"
                    >
                      <span className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0d1224] px-8 py-3.5 font-display text-sm font-bold text-white transition-all duration-300 group-hover:bg-transparent group-hover:text-[#0d1224]">
                        {isSubmitting ? "Transmitting..." : "Send Message"}
                        <svg className="size-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* ─── Right Column: Contact Details & Socials ─── */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                <span className="text-[#16f2b3]">{"<"}</span>
                Direct Channels
                <span className="text-[#16f2b3]">{">"}</span>
              </h3>

              {contactDetails.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card group flex items-start gap-4 rounded-xl border border-white/5 p-5 transition-all duration-300 hover:border-[#16f2b3]/40 hover:-translate-y-1"
                >
                  <div className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/10 bg-[#101426] transition-transform group-hover:scale-110">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-[#8892b0]">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 block truncate font-mono text-sm font-medium text-white transition-colors group-hover:text-[#16f2b3]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-mono text-sm font-medium text-[#d3d8e8]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Presence Card */}
            <div className="glass-card rounded-2xl border border-white/5 p-6">
              <h4 className="font-display text-base font-semibold text-white">
                Social Profiles & Networks
              </h4>
              <p className="mt-1 text-xs text-[#8892b0]">
                Feel free to connect with me across any of these platforms:
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {socialProfiles.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border border-white/5 bg-[#101426] p-3 text-[#8892b0] transition-all duration-300 hover:border-[#16f2b3]/50 hover:text-[#16f2b3] hover:shadow-[0_0_15px_rgba(22,242,179,0.15)] hover:-translate-y-1"
                  >
                    {social.icon}
                    <span className="font-mono text-[11px]">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Badge Card */}
            <div className="rounded-xl border border-[#16f2b3]/30 bg-gradient-to-r from-[#16f2b3]/10 to-transparent p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex size-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16f2b3] opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-[#16f2b3]" />
                </span>
                <p className="font-mono text-xs font-semibold text-[#16f2b3]">
                  Immediate Availability
                </p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#8892b0]">
                Currently considering full-time software engineering roles, high-impact contract work, and startup advisory.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
