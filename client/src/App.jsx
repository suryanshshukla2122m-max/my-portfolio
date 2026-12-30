import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import axios from "axios";
import {
  ArrowUpRight,
  Asterisk,
  FileText,
  Mail,
  Menu,
  X,
  Send,
  CheckCircle2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Ye saari files client/public/ folder me honi chahiye
const profileImg = "/profile.png";
const profileClosedImg = "/profile_closed.png";

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const SKILLS = [
  { index: "01", title: "Languages", items: "JavaScript, TypeScript, Java, C" },
  { index: "02", title: "Frontend", items: "React.js, Next.js, HTML5, CSS3" },
  { index: "03", title: "Backend", items: "Node.js, Express.js, REST APIs, Zod" },
  { index: "04", title: "Database & Tools", items: "MongoDB, Mongoose, Supabase, MySQL, Git, GitHub, Vitest, Vercel" },
  { index: "05", title: "AI-Assisted Development", items: "ChatGPT, Gemini, Claude, Google AI Studio — rapid prototyping, UI/UX & full-stack app building, debugging" },
];

const EDUCATION = [
  { period: "2024 – Present", degree: "B.Tech in CSE (Data Science)", org: "AKTU", score: "CGPA 7.4" },
  { period: "2022 – 2024", degree: "Diploma in Information Technology", org: "BTEUP", score: "75%" },
  { period: "2022", degree: "Class XII (Senior Secondary)", org: "CBSE", score: "71%" },
];

const PROJECTS = [
  {
    id: "01",
    title: "SiteVoice AEC",
    category: "AI & Full-Stack MERN",
    image: "/sitevoice.png",
    visualLabel: "Voice → Gemini → MongoDB",
    summary:
      "Voice-driven construction project management platform enabling site engineers to create and search tasks and snags hands-free using natural speech.",
    points: [
      "Complete Voice → Speech Recognition → Gemini Intent → Confirmation → REST API → MongoDB workflow.",
      "RESTful APIs built in Node.js & Express.js with Mongoose schemas for project, task, and snag management.",
      "Confirmation-based actions and structured error handling for reliable command execution.",
    ],
    tech: "React.js • Node.js • Express.js • MongoDB • Gemini API • Web Speech API",
    live: "https://sitevoice-aec.ai.studio/",
    github: "https://github.com/suryanshshukla2122m-max",
  },
  {
    id: "02",
    title: "Full Stack Food Delivery Platform",
    category: "End-to-End MERN",
    image: "/foodapp.png",
    visualLabel: "Storefront & Admin Portal",
    summary:
      "Production-style online food ordering and live tracking web app featuring a customer storefront and a dedicated Admin Portal.",
    points: [
      "Secure RESTful APIs for authentication, menu management, cart, and checkout processing.",
      "Admin Portal to manage product catalogs, media uploads, and live customer orders.",
      "Multer media uploads and Mongoose object modeling for optimized database queries.",
    ],
    tech: "React.js • Node.js • Express.js • MongoDB • Mongoose • Multer",
    live: "#",
    github: "https://github.com/suryanshshukla2122m-max",
  },
  {
    id: "03",
    title: "TokenTrim by Meterline",
    category: "Full-Stack FinOps / AI Infrastructure",
    image: "/tokentrim.png",
    visualLabel: "24 Models • Zero Double-Counting",
    summary:
      "A deterministic FinOps web app that audits multi-model LLM spend across 24 models from OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq with live annual savings.",
    points: [
      "Pure TypeScript waterfall pricing engine: tier right-sizing, prompt caching (≥1,024 tokens), 24h batch discounts, routing, and volume rates.",
      "Plain-English Gemini AI intake with Zod validation, review banner, and deterministic local fallback on API timeout/503.",
      "PII-stripped shareable audit links (/r/[id]) backed by Supabase & Resend; 15/15 Vitest unit & contract tests passing.",
    ],
    tech: "Next.js • TypeScript • Zod • Supabase • Gemini API • Resend • Vitest • Vercel",
    live: "https://llm-cost-optimizer-gamma.vercel.app",
    github: "https://github.com/suryanshshukla2122m-max/llm-cost-optimizer",
  },
];

export default function App() {
  const containerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", purpose: "Placement / Job", message: "" });
  const [status, setStatus] = useState({ loading: false, msg: "", error: false });

  useEffect(() => {
    let blinkTimeout;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => {
        setIsBlinking(false);
      }, 140);
    }, 3500);

    return () => {
      clearInterval(blinkInterval);
      clearTimeout(blinkTimeout);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-nav", { y: -20, opacity: 0, duration: 0.7 })
        .from(".hero-bg-word", { y: 40, opacity: 0, duration: 1.0 }, "-=0.4")
        .from(".hero-portrait", { y: 70, scale: 0.96, opacity: 0, duration: 1.1 }, "-=0.75")
        .from(".hero-reveal", { y: 28, opacity: 0, stagger: 0.1, duration: 0.8 }, "-=0.75")
        .from(".hero-float-card", { x: 35, opacity: 0, stagger: 0.15, duration: 0.8 }, "-=0.6");

      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 1 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
            },
          }
        );
      });

      gsap.fromTo(
        ".edu-row",
        { x: -20, opacity: 1 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#about",
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".project-row",
        { y: 30, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, msg: "", error: false });
    try {
      const api = import.meta.env.VITE_API_URL || "http://localhost:5000";
      await axios.post(`${api}/api/contact`, form);
      setStatus({ loading: false, msg: "Message sent! I'll get back to you soon.", error: false });
      setForm({ name: "", email: "", purpose: "Placement / Job", message: "" });
    } catch {
      setStatus({ loading: false, msg: "Failed to send. Please email me directly.", error: true });
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-white relative">
      {/* FULL-SCREEN EDITORIAL HERO */}
      <section id="home" className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#050505] border-b border-white/10">
        {/* Top Navigation Bar */}
        <header className="hero-nav relative z-30 flex items-center justify-between px-6 md:px-12 py-6">
          <a href="#home" className="text-base md:text-lg font-bold tracking-tight">
            SS.<sup className="text-[10px] font-normal ml-0.5 text-zinc-400">®</sup>
          </a>

          <nav className="hidden md:flex items-center gap-10 text-sm text-zinc-300">
            <a href="#home" className="text-white underline underline-offset-4 decoration-white/60">Home</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#work" className="hover:text-white transition">
              Builds <sup className="text-[10px] text-zinc-500">(03)</sup>
            </a>
            <a href="#skills" className="hover:text-white transition">
              Skills <sup className="text-[10px] text-zinc-500">(05)</sup>
            </a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>

          <div className="flex items-center gap-5">
            <a
              href="/Suryansh Shukla Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition"
            >
              <FileText size={14} /> Resume
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 text-white hover:opacity-70 transition"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>

        {/* Mobile / Overlay Menu */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 bg-black flex flex-col justify-center items-center gap-8 text-3xl font-bold tracking-tight">
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-8 p-2 text-zinc-400 hover:text-white"
            >
              <X size={28} />
            </button>
            <a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-zinc-400">Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-zinc-400">About &amp; Education</a>
            <a href="#work" onClick={() => setMenuOpen(false)} className="hover:text-zinc-400">Featured Builds (03)</a>
            <a href="#skills" onClick={() => setMenuOpen(false)} className="hover:text-zinc-400">Skills</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-zinc-400">Contact</a>
          </div>
        )}

        {/* Massive Background Display Word */}
        <div className="hero-bg-word pointer-events-none select-none absolute inset-x-0 top-[13%] flex justify-center z-0 overflow-hidden">
          <span className="text-[clamp(4rem,16.5vw,15.5rem)] font-extrabold uppercase tracking-tighter text-white/[0.06] leading-none whitespace-nowrap">
            SURYANSH
          </span>
        </div>

        {/* Center Large Portrait — Smooth Natural Blinking Effect */}
        <div className="hero-portrait pointer-events-none absolute inset-x-0 bottom-0 flex justify-center items-end z-10">
          <div className="relative h-[88vh] md:h-[95vh] w-auto">
            {/* Open Eyes Image (Base) */}
            <img
              src={profileImg}
              alt="Suryansh Shukla"
              className="h-full w-auto max-w-none object-cover object-top"
              style={{
                filter: "grayscale(100%) contrast(1.08) brightness(0.98)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
              }}
            />
            {/* Closed Eyes Image (Overlay) */}
            <img
              src={profileClosedImg}
              alt="Suryansh Shukla Blinking"
              aria-hidden="true"
              className="absolute inset-0 h-full w-auto max-w-none object-cover object-top transition-opacity duration-[60ms] ease-in-out"
              style={{
                opacity: isBlinking ? 1 : 0,
                filter: "grayscale(100%) contrast(1.08) brightness(0.98)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
              }}
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
        </div>

        {/* Left Tagline */}
        <div className="hero-reveal relative z-20 px-6 md:px-12 mt-auto mb-auto pt-12 md:pt-0 max-w-xs">
          <p className="text-sm leading-relaxed text-zinc-200 font-normal">
            I design &amp; build scalable full-stack MERN and AI web applications that are fast, clean, and built for real impact.
          </p>
        </div>

        {/* Right Floating White Project Preview Card */}
        <a
          href="#work"
          className="hero-float-card animate-float-subtle hidden lg:block absolute right-10 top-[35%] z-20 w-48 bg-white text-black p-2.5 shadow-2xl hover:scale-105 transition-transform"
        >
          <div className="aspect-square w-full bg-zinc-950 overflow-hidden mb-2.5">
            <img
              src="/sitevoice.png"
              alt="SiteVoice AEC"
              className="w-full h-full object-cover grayscale hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium">
            <span className="flex items-center gap-1 font-bold">
              <Asterisk size={12} /> SiteVoice
            </span>
            <span className="text-zinc-500">AI App</span>
          </div>
        </a>

        {/* Bottom Bar: Giant Name + Let's Talk Card */}
        <div className="relative z-20 px-6 md:px-12 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="hero-reveal">
            <p className="text-xs text-zinc-400 mb-1">©2026</p>
            <h1 className="text-5xl sm:text-7xl md:text-[7.5vw] font-extrabold uppercase tracking-tighter leading-[0.88] text-white">
              SURYANSH
            </h1>
          </div>

          <a
            href="#contact"
            className="hero-float-card flex items-center gap-3.5 bg-white text-black p-2 pr-3 w-fit shadow-2xl hover:bg-zinc-200 transition"
          >
            <img
              src={profileImg}
              alt="Suryansh"
              className="w-14 h-14 object-cover object-top grayscale"
            />
            <div className="pr-2">
              <p className="text-[11px] text-zinc-500 flex items-center justify-between gap-4">
                Let&apos;s Talk <Asterisk size={11} />
              </p>
              <p className="text-sm font-bold leading-tight mt-0.5">Suryansh Shukla</p>
              <p className="text-[11px] text-zinc-600">Full-Stack Developer</p>
            </div>
            <div className="w-9 h-9 bg-black text-white flex items-center justify-center shrink-0">
              <ArrowUpRight size={17} />
            </div>
          </a>
        </div>
      </section>

      {/* ABOUT / EXPERIENCE / EDUCATION */}
      <section id="about" className="max-w-6xl mx-auto px-6 md:px-12 py-24 border-b border-white/10">
        <div className="reveal-up flex items-end justify-between border-b border-white/10 pb-6 mb-14">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">About &amp; Background</h2>
          <span className="text-xs text-zinc-500">01 — Experience</span>
        </div>

        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5 reveal-up">
            <p className="text-xs uppercase tracking-wider text-zinc-400 mb-3">Work Experience</p>
            <h3 className="text-2xl font-bold mb-1">Web Development Intern</h3>
            <p className="text-sm text-zinc-400 mb-5">Tek Circles</p>
            <ul className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <li className="flex gap-2.5">
                <CheckCircle2 size={16} className="text-white shrink-0 mt-0.5" />
                Built responsive user interfaces using modern frontend standards and semantic HTML/CSS.
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 size={16} className="text-white shrink-0 mt-0.5" />
                Collaborated with the team to implement and enhance core web application workflows.
              </li>
              <li className="flex gap-2.5">
                <CheckCircle2 size={16} className="text-white shrink-0 mt-0.5" />
                Debugged codebases and ran functional testing to optimize performance and UX.
              </li>
            </ul>
          </div>

          <div className="md:col-span-7 border-t border-white/10">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="edu-row flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-white/10 gap-2">
                <div>
                  <p className="text-xs text-zinc-500 mb-1">{edu.period}</p>
                  <h4 className="text-lg font-bold">{edu.degree}</h4>
                  <p className="text-xs text-zinc-400">{edu.org}</p>
                </div>
                <span className="text-xs font-medium border border-white/20 px-3 py-1 w-fit">{edu.score}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED BUILDS */}
      <section id="work" className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-b border-white/10">
        <div className="reveal-up flex items-end justify-between border-b border-white/10 pb-6 mb-14">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Featured Builds</h2>
          <span className="text-xs text-zinc-500">02 — Live &amp; Production (03)</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="project-row border border-white/12 bg-[#0B0B0B] overflow-hidden flex flex-col justify-between hover:border-white/50 transition duration-300 group"
            >
              {/* Custom Image Banner */}
              <div className="h-48 bg-zinc-950 border-b border-white/10 relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-4 text-[11px] text-white/80 bg-black/75 px-2.5 py-1 tracking-wide">
                  {p.visualLabel}
                </span>
                <span className="absolute top-3 right-4 text-xs text-white/70 bg-black/75 px-2 py-0.5 font-medium">
                  ({p.id})
                </span>
              </div>

              {/* Card Content */}
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-zinc-400 mb-2">{p.category}</p>
                  <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">{p.summary}</p>
                  <ul className="space-y-2 text-xs text-zinc-300 mb-6 leading-relaxed">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="text-zinc-500">—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-zinc-500">{p.tech}</p>
                </div>

                <div className="flex items-center gap-6 mt-7 pt-5 border-t border-white/10">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition"
                  >
                    <GithubIcon size={15} /> Source Code
                  </a>
                  {p.live !== "#" && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
                    >
                      Live Demo <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-6 md:px-12 py-24 border-b border-white/10">
        <div className="reveal-up flex items-end justify-between border-b border-white/10 pb-6 mb-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Technical Skills</h2>
          <span className="text-xs text-zinc-500">03 — Stack</span>
        </div>

        <div className="border-t border-white/10">
          {SKILLS.map((s) => (
            <div key={s.index} className="reveal-up flex flex-col md:flex-row md:items-center justify-between py-7 border-b border-white/10 gap-3 hover:bg-white/[0.02] px-2 transition">
              <div className="flex items-center gap-6">
                <span className="text-xs text-zinc-500">{s.index}</span>
                <h3 className="text-xl md:text-2xl font-bold">{s.title}</h3>
              </div>
              <p className="text-sm text-zinc-300 md:text-right md:max-w-md leading-relaxed">{s.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-4xl mx-auto px-6 md:px-12 py-24">
        <div className="reveal-up text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-zinc-500 mb-3">04 — Contact</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Let&apos;s Talk</h2>
          <p className="text-sm text-zinc-400 mt-3">
            Open to software development internships, job opportunities, and freelance projects.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="reveal-up space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-transparent border border-white/20 px-4 py-4 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white transition"
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent border border-white/20 px-4 py-4 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white transition"
            />
          </div>
          <select
            value={form.purpose}
            onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            className="w-full bg-black border border-white/20 px-4 py-4 text-sm focus:outline-none focus:border-white transition"
          >
            <option value="Placement / Job">Placement / Job Opportunity</option>
            <option value="Freelance Project">Freelance Project</option>
            <option value="Other">Other</option>
          </select>
          <textarea
            rows="4"
            required
            placeholder="Tell me about the role or project..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-transparent border border-white/20 px-4 py-4 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white transition"
          />
          <button
            type="submit"
            disabled={status.loading}
            className="w-full bg-white text-black hover:bg-zinc-200 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            <Send size={16} /> {status.loading ? "Sending..." : "Send Message"}
          </button>
          {status.msg && (
            <p className={`text-sm text-center mt-2 ${status.error ? "text-red-400" : "text-white"}`}>
              {status.msg}
            </p>
          )}
        </form>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p>© 2026 Suryansh Shukla</p>
        <div className="flex items-center gap-6">
          <a href="mailto:suryanshshukla2122m@gmail.com" className="hover:text-white flex items-center gap-1.5">
            <Mail size={14} /> Email
          </a>
          <a href="https://github.com/suryanshshukla2122m-max" target="_blank" rel="noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/suryansh-shukla-537b31255" target="_blank" rel="noreferrer" className="hover:text-white">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}