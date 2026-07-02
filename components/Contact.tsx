import React, { useState } from "react";
import { BIO } from "../constants";

const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const to = "saimonhossan34567@gmail.com";
    const subject = encodeURIComponent(`Contact from ${name || "Website Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-[color:var(--surface-2)] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[color:var(--fg-strong)] mb-6">
                Let's build something{" "}
                <span className="text-[color:var(--accent-on-surface-2)]">
                  extraordinary
                </span>
                .
              </h2>
              <p className="text-[color:var(--fg-muted)] text-lg leading-relaxed">
                Currently looking for new opportunities and collaborations. If
                you have a project in mind or just want to say hi, feel free to
                reach out!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-[color:var(--fg-muted)]">
                <div className="contact-icon-tile contact-icon-tile--indigo shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--fg-muted)]">
                    Email Me
                  </p>
                  <p className="font-semibold text-[color:var(--fg-strong)]">
                    {BIO.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[color:var(--fg-muted)]">
                <div className="contact-icon-tile contact-icon-tile--violet shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--fg-muted)]">
                    Location
                  </p>
                  <p className="font-semibold text-[color:var(--fg-strong)]">
                    {BIO.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href={BIO.github}
                target={"blank"}
                className="p-3 rounded-2xl glass border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] hover:opacity-90 transition-colors"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                  className="w-5 h-5 invert"
                  alt="Github"
                />
              </a>
              <a
                href={BIO.linkedin}
                target={"blank"}
                className="p-3 rounded-2xl glass border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] hover:opacity-90 transition-colors"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                  className="w-5 h-5"
                  alt="LinkedIn"
                />
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] p-8 rounded-3xl space-y-6 shadow-2xl shadow-indigo-600/10"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[color:var(--fg-muted)]">
                  Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-[color:var(--chip-bg)] border border-[color:var(--chip-border)] rounded-xl px-4 py-3 text-[color:var(--fg-strong)] placeholder:text-[color:var(--fg-muted)] focus:outline-none focus:border-indigo-500/40 focus:ring-2 focus:ring-indigo-500/15 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[color:var(--fg-muted)]">
                  Email
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-[color:var(--chip-bg)] border border-[color:var(--chip-border)] rounded-xl px-4 py-3 text-[color:var(--fg-strong)] placeholder:text-[color:var(--fg-muted)] focus:outline-none focus:border-indigo-500/40 focus:ring-2 focus:ring-indigo-500/15 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[color:var(--fg-muted)]">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full bg-[color:var(--chip-bg)] border border-[color:var(--chip-border)] rounded-xl px-4 py-3 text-[color:var(--fg-strong)] placeholder:text-[color:var(--fg-muted)] focus:outline-none focus:border-indigo-500/40 focus:ring-2 focus:ring-indigo-500/15 transition-colors resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-black transition-all transform hover:scale-[1.01] shadow-2xl shadow-indigo-600/20"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
