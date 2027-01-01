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
  Code2,
  Layers,
  Server,
  Database,
  Sparkles,
  Globe,
  Pause,
  Play,
  ExternalLink,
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

const LinkedinIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const SKILLS = [
  {
    index: "01",
    title: "Languages",
    itemsList: ["JavaScript", "TypeScript", "Java", "C"],
    icon: Code2,
  },
  {
    index: "02",
    title: "Frontend",
    itemsList: ["React.js", "Next.js", "HTML5", "CSS3"],
    icon: Layers,
  },
  {
    index: "03",
    title: "Backend",
    itemsList: ["Node.js", "Express.js", "REST APIs", "Zod"],
    icon: Server,
  },
  {
    index: "04",
    title: "Database & Tools",
    itemsList: ["MongoDB", "Mongoose", "Supabase", "MySQL", "Git", "GitHub", "Vitest", "Vercel"],
    icon: Database,
  },
  {
    index: "05",
    title: "AI-Assisted Development",
    itemsList: [
      "ChatGPT",
      "Gemini",
      "Claude",
      "Google AI Studio",
      "Rapid Prototyping",
      "UI/UX & Full-Stack",
      "Debugging",
    ],
    icon: Sparkles,
  },
];

const EDUCATION = [
  {
    period: "2024 – Present",
    degree: "B.Tech in CSE (Data Science)",
    org: "AKTU",
    prefix: "CGPA ",
    target: 7.4,
    decimals: 1,
    suffix: "",
  },
  {
    period: "2022 – 2024",
    degree: "Diploma in Information Technology",
    org: "BTEUP",
    prefix: "",
    target: 75,
    decimals: 0,
    suffix: "%",
  },
  {
    period: "2022",
    degree: "Class XII (Senior Secondary)",
    org: "CBSE",
    prefix: "",
    target: 71,
    decimals: 0,
    suffix: "%",
  },
];

const PROJECTS = [
  {
    id: "01",
    title: "SiteVoice AEC — Voice-Driven Construction Management Platform",
    category: "AI & Full-Stack MERN",
    image: "/sitevoice.png",
    visualLabel: "Architectural Concrete & Copper",
    summary:
      "A luxury, voice-first full-stack construction site management platform built with the MERN stack, Gemini AI, and real-time Web Speech API. Overhauled with an 'Architectural Concrete & Copper' design system featuring custom WebGL shaders, smooth-scroll choreography, and 60–120 FPS performance optimizations.",
    points: [
      "Voice-First AI Workflow: Engineered hands-free site reporting using the Web Speech API, Web Audio API (AnalyserNode), and Gemini API to convert spoken construction updates into structured tasks, snags, and project actions in real time.",
      "Full-Stack Architecture & Data Persistence: Built a modular Node.js / Express.js backend connected to MongoDB Atlas with Mongoose schemas for role-based team management, projects, tasks, and snag tracking.",
      "Custom 'Architectural Concrete & Copper' Design System: Rebuilt the entire UI from the ground up with custom CSS design tokens, brushed-copper metallic accents, structural hairlines, and a transparent custom brand logo — eliminating generic boxy layouts.",
      "High-End Motion Graphics & Shaders: Integrated a Three.js / GLSL interactive hero shader, custom GSAP animations (ScrollTrigger, CustomEase, DrawSVG, MotionPath), Lenis smooth scrolling, continuous 3D orbiting project cards with glass overlays, scroll-triggered metric rings, magnetic buttons, and a custom ring cursor.",
      "Performance Optimization & Deployment: Streamlined GPU-heavy backdrop-filter blurs, film-grain overlays, and continuous border repaints with will-change: transform for smooth 60–120 FPS rendering across modals, tables, and panoramic banners, deployed live on Vercel via GitHub.",
    ],
    tech: "React.js · Node.js · MongoDB Atlas · Gemini AI · Web Speech API · Three.js · GSAP · Lenis · Vercel",
    live: "https://sitevoice-aec-final.vercel.app",
    github: "https://github.com/suryanshshukla2122m-max/sitevoice-aec-project",
    badge: "PROJECT // 01",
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
    badge: "PROJECT // 02",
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
      "Pure TypeScript waterfall pricing engine: tier right-sizing, prompt caching (=1,024 tokens), 24h batch discounts, routing, and volume rates.",
      "Plain-English Gemini AI intake with Zod validation, review banner, and deterministic local fallback on API timeout/503.",
      "PII-stripped shareable audit links (/r/[id]) backed by Supabase & Resend; 15/15 Vitest unit & contract tests passing.",
    ],
    tech: "Next.js • TypeScript • Zod • Supabase • Gemini API • Resend • Vitest • Vercel",
    live: "https://llm-cost-optimizer-gamma.vercel.app",
    github: "https://github.com/suryanshshukla2122m-max/llm-cost-optimizer",
    badge: "PROJECT // 03",
  },
];

// Glowing White Rose Petals for Envelope Open
const WHITE_PETALS = [
  { id: 1, left: "6%", delay: "0s", dur: "4.6s", size: 13, rot: 25 },
  { id: 2, left: "19%", delay: "0.6s", dur: "5.2s", size: 16, rot: -40 },
  { id: 3, left: "34%", delay: "1.2s", dur: "4.9s", size: 11, rot: 65 },
  { id: 4, left: "50%", delay: "0.2s", dur: "5.7s", size: 15, rot: -15 },
  { id: 5, left: "66%", delay: "1.5s", dur: "4.5s", size: 14, rot: 50 },
  { id: 6, left: "81%", delay: "0.8s", dur: "5.3s", size: 12, rot: -60 },
  { id: 7, left: "91%", delay: "1.9s", dur: "4.8s", size: 15, rot: 35 },
  { id: 8, left: "26%", delay: "2.3s", dur: "5.5s", size: 10, rot: -25 },
  { id: 9, left: "72%", delay: "1.0s", dur: "4.7s", size: 13, rot: -45 },
];

// 160 Dense Magnetic Grains for SiteVoice AEC Assembly
const GRAINS = Array.from({ length: 160 }, (_, i) => {
  const col = i % 16;
  const row = Math.floor(i / 16);
  const seed = (i * 9301 + 49297) % 233280;
  const rnd = seed / 233280;
  return {
    id: i,
    tx: (col - 7.5) * 13,
    ty: (row - 4.5) * 18,
    sx: 180 + rnd * 460,
    sy: (rnd - 0.5) * 420,
    size: 1.5 + (i % 3),
    opacity: 0.45 + (i % 5) * 0.12,
  };
});

const NAV_LINKS = [
  { num: "01", label: "Home", href: "#home" },
  { num: "02", label: "About & Education", href: "#about" },
  { num: "03", label: "Featured Builds (03)", href: "#work" },
  { num: "04", label: "Technical Skills (05)", href: "#skills" },
  { num: "05", label: "Contact", href: "#contact" },
];

export default function App() {
  const containerRef = useRef(null);
  const wavePathRef = useRef(null);
  const menuDrawerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [expOpen, setExpOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    purpose: "Placement / Job",
    message: "",
  });
  const [status, setStatus] = useState({ loading: false, msg: "", error: false });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // GSAP HUD Drawer Menu Animation
  useEffect(() => {
    if (menuOpen && menuDrawerRef.current) {
      const tl = gsap.timeline();
      tl.fromTo(
        menuDrawerRef.current,
        { x: "100%", opacity: 0.4 },
        { x: "0%", opacity: 1, duration: 0.45, ease: "expo.out" }
      ).fromTo(
        ".hud-menu-item",
        { x: 36, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: "power3.out" },
        "-=0.2"
      );
    }
  }, [menuOpen]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Flowing Wavy SVG Scroll-Trigger Path
      if (wavePathRef.current) {
        const len = wavePathRef.current.getTotalLength();
        gsap.set(wavePathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(wavePathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#journey-wave",
            start: "top 75%",
            end: "bottom 85%",
            scrub: 0.8,
          },
        });
      }

      // 1. HERO ENTRANCE + 160 Dense Magnetic Grains Assembly
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        ".hero-portrait",
        { scale: 1.5, y: 30, opacity: 0.25 },
        { scale: 1, y: 0, opacity: 1, duration: 1.25, ease: "expo.inOut" }
      )
        .from(".hero-nav", { y: -44, opacity: 0, duration: 0.65 }, "-=0.5")
        .from(".hero-bg-word", { scale: 1.25, opacity: 0, duration: 0.8 }, "-=0.55")
        .from(".hero-reveal", { y: 30, opacity: 0, stagger: 0.08, duration: 0.65 }, "-=0.5")
        // 160 Magnetic Grains fly from right side & snap tightly together
        .fromTo(
          ".sitevoice-grain",
          {
            x: (i) => GRAINS[i].sx,
            y: (i) => GRAINS[i].sy,
            opacity: 0,
            scale: 1.8,
          },
          {
            x: (i) => GRAINS[i].tx,
            y: (i) => GRAINS[i].ty,
            opacity: (i) => GRAINS[i].opacity,
            scale: 1,
            duration: 0.9,
            stagger: { each: 0.004, from: "random" },
            ease: "expo.out",
          },
          "-=0.45"
        )
        .fromTo(
          ".sitevoice-card-shell",
          { opacity: 0, scale: 0.88, filter: "blur(8px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.55, ease: "power3.out" },
          "-=0.25"
        )
        .to(".sitevoice-grain", { opacity: 0, scale: 0, duration: 0.4, stagger: 0.001 }, "-=0.25");

      // 2. Work Experience Envelope Auto-Open + Petals on Scroll
      ScrollTrigger.create({
        trigger: "#about",
        start: "top 68%",
        onEnter: () => setExpOpen(true),
      });

      // 3. VFX Education Cards Reveal
      gsap.fromTo(
        ".edu-vfx-card",
        { clipPath: "inset(0 100% 0 0)", x: -24, opacity: 0 },
        {
          clipPath: "inset(0 0% 0 0)",
          x: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 0.7,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#about",
            start: "top 74%",
          },
        }
      );

      // 4. Rolling Education Percentages
      gsap.utils.toArray(".edu-score-counter").forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reset",
          },
          onUpdate: () => {
            el.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // 5. Generic Reveal-Up
      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0.7 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
            },
          }
        );
      });

      // 6. Technical Skills kinetic entrance
      gsap.fromTo(
        ".skill-kinetic-row",
        { x: -20, opacity: 0.45 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#skills",
            start: "top 82%",
          },
        }
      );

      // 7. EXACT LET'S TALK CHOREOGRAPHY (NO OUTER BOX, TRUE EDGE-OF-SCREEN ENTRY)
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top 78%",
          toggleActions: "play none none reset",
        },
        defaults: { ease: "expo.out" },
      });

      contactTl
        .fromTo(
          ".contact-field-left",
          { x: "-100vw", opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9 }
        )
        .fromTo(
          ".contact-field-right",
          { x: "100vw", opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9 },
          "<"
        )
        .fromTo(
          ".contact-split-left",
          { x: "-100vw", opacity: 0 },
          { x: 0, opacity: 1, duration: 0.85 },
          "-=0.5"
        )
        .fromTo(
          ".contact-split-right",
          { x: "100vw", opacity: 0 },
          { x: 0, opacity: 1, duration: 0.85 },
          "<"
        )
        .fromTo(
          ".contact-split-select",
          { opacity: 0 },
          { opacity: 1, duration: 0.35 },
          "-=0.2"
        )
        .fromTo(
          ".contact-field-zoom-out",
          { scale: 1.45, opacity: 0, filter: "blur(6px)" },
          { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.8 },
          "-=0.3"
        )
        .fromTo(
          ".contact-field-emerge",
          { scale: 0.25, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.75, ease: "back.out(1.7)" },
          "-=0.4"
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
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-white relative overflow-x-hidden">
      {/* MOTION GRAPHICS CSS */}
      <style>{`
        /* Permanent Slow-Motion Natural Eye Blink */
        @keyframes slowNaturalBlink {
          0%, 56% { opacity: 0; }
          68% { opacity: 1; }
          75% { opacity: 1; }
          88%, 100% { opacity: 0; }
        }
        .animate-slow-blink {
          animation: slowNaturalBlink 4.2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
          will-change: opacity;
        }

        /* Interactive Section & Hero Heading Hover */
        .hero-name-hover {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), letter-spacing 0.35s ease, text-shadow 0.35s ease;
        }
        .hero-name-hover:hover {
          letter-spacing: 0.04em;
          transform: skewX(-6deg) scale(1.03);
          color: transparent;
          -webkit-text-stroke: 1.5px #ffffff;
          text-shadow: 0 0 24px rgba(255, 255, 255, 0.3);
        }

        .section-heading-interactive {
          display: inline-block;
          cursor: default;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), letter-spacing 0.3s ease, text-shadow 0.3s ease;
        }
        .section-heading-interactive:hover {
          transform: skewX(-4deg) translateX(4px);
          letter-spacing: 0.025em;
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
        }

        /* Button Shimmer Sweep */
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(240%) skewX(-20deg); }
        }
        .btn-kinetic:hover .btn-sweep {
          animation: shimmerSweep 0.7s ease forwards;
        }

        /* 3D Revolving Projects Carousel */
        @keyframes revolveRing {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(-360deg); }
        }
        .carousel-scene {
          perspective: 1400px;
        }
        .carousel-ring {
          transform-style: preserve-3d;
          animation: revolveRing 22s linear infinite;
          will-change: transform;
        }
        .carousel-ring.paused {
          animation-play-state: paused;
        }
        .carousel-item {
          position: absolute;
          top: 50%;
          left: 50%;
          transform-style: preserve-3d;
          backface-visibility: visible;
        }

        /* Transparent Glassmorphic Modal Open */
        @keyframes jarvisGlassOpen {
          0% {
            opacity: 0;
            transform: scale(0.84) perspective(1000px) rotateX(12deg);
            filter: blur(8px);
          }
          100% {
            opacity: 1;
            transform: scale(1) perspective(1000px) rotateX(0deg);
            filter: blur(0px);
          }
        }
        .animate-jarvis-glass {
          animation: jarvisGlassOpen 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* Orbiting Icons in Technical Skills */
        @keyframes spinOrbit {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-orbit-spin {
          animation: spinOrbit 10s linear infinite;
        }

        /* Floating Hero Card */
        @keyframes hudFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-hud-float {
          animation: hudFloat 4.8s ease-in-out infinite;
        }

        /* True 3D Envelope Open */
        .envelope-wrapper {
          perspective: 1200px;
        }
        .envelope-flap {
          transform-origin: top center;
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s ease;
          transform-style: preserve-3d;
        }
        .envelope-flap.closed {
          transform: rotateX(0deg);
          opacity: 1;
        }
        .envelope-flap.opened {
          transform: rotateX(-175deg);
          opacity: 0;
        }

        /* Falling Glowing White Rose Petals */
        @keyframes petalFall {
          0% {
            transform: translateY(-14px) translateX(0px) rotate(0deg) scale(0.75);
            opacity: 0;
          }
          15% { opacity: 0.92; }
          50% {
            transform: translateY(140px) translateX(20px) rotate(135deg) scale(1);
            opacity: 0.82;
          }
          85% { opacity: 0.55; }
          100% {
            transform: translateY(310px) translateX(-16px) rotate(280deg) scale(0.7);
            opacity: 0;
          }
        }
        .animate-white-petal {
          animation-name: petalFall;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.9));
        }

        /* Radar & Motion Graphics for Let's Talk */
        @keyframes radarPulse {
          0% { transform: translate(-50%, -50%) scale(0.65); opacity: 0.35; }
          100% { transform: translate(-50%, -50%) scale(1.6); opacity: 0; }
        }
        .animate-radar {
          animation: radarPulse 3.6s ease-out infinite;
        }
        @keyframes dashSpin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .animate-dash-spin {
          animation: dashSpin 28s linear infinite;
        }

        /* Scanline */
        @keyframes scanLine {
          0% { top: -5%; }
          100% { top: 105%; }
        }
        .animate-scan {
          animation: scanLine 2.8s linear infinite;
        }

        /* Footer Social Hover */
        .social-icon-btn {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease;
        }
        .social-icon-btn:hover {
          transform: translateY(-4px) scale(1.06);
          background-color: #ffffff;
          color: #050505;
          box-shadow: 0 0 18px rgba(255, 255, 255, 0.4);
        }
      `}</style>

      {/* FULL-SCREEN EDITORIAL HERO */}
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#050505] border-b border-white/10"
      >
        {/* Top Animated Glass Navigation Bar */}
        <header className="hero-nav relative z-30 flex items-center justify-center md:justify-between px-6 md:px-12 py-5">
          <div className="hidden md:block w-28" />

          <nav className="hidden md:flex items-center gap-6 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-300 bg-white/[0.04] backdrop-blur-xl border border-white/15 px-6 py-2.5 rounded-full shadow-[0_0_25px_rgba(255,255,255,0.05)]">
            <a href="#home" className="text-white px-2.5 py-1 rounded-full bg-white/10 transition">
              Home
            </a>
            <a
              href="#about"
              className="px-2.5 py-1 rounded-full hover:bg-white/10 hover:text-white transition"
            >
              About
            </a>
            <a
              href="#work"
              className="px-2.5 py-1 rounded-full hover:bg-white/10 hover:text-white transition"
            >
              Builds <sup className="text-[9px] text-zinc-400">03</sup>
            </a>
            <a
              href="#skills"
              className="px-2.5 py-1 rounded-full hover:bg-white/10 hover:text-white transition"
            >
              Skills <sup className="text-[9px] text-zinc-400">05</sup>
            </a>
            <a
              href="#contact"
              className="px-2.5 py-1 rounded-full hover:bg-white/10 hover:text-white transition"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 ml-auto md:ml-0">
            <a
              href="/Suryansh_Shukla_Resume_Final.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-kinetic group relative overflow-hidden hidden sm:flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-black bg-white px-4 py-2 rounded-full border border-white hover:shadow-[0_0_24px_rgba(255,255,255,0.45)] transition-all"
            >
              <span className="btn-sweep pointer-events-none absolute inset-y-0 left-0 w-10 bg-black/20 -translate-x-full" />
              <FileText size={13} className="group-hover:-translate-y-0.5 transition-transform" />
              <span>Resume</span>
              <ArrowUpRight
                size={13}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 text-white bg-white/[0.04] border border-white/20 rounded-full hover:bg-white hover:text-black transition"
              aria-label="Open Menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </header>

        {/* GSAP HUD Slide-Out Menu Drawer */}
        {menuOpen && (
          <div
            className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-md flex justify-end"
            onClick={() => setMenuOpen(false)}
          >
            <aside
              ref={menuDrawerRef}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm h-full bg-[#070707]/95 backdrop-blur-2xl border-l border-white/20 p-8 flex flex-col justify-between overflow-hidden"
            >
              <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-white/50" />
              <span className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/50" />
              <div className="pointer-events-none absolute inset-x-0 h-px bg-white/15 animate-scan" />

              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-zinc-400">
                  Navigation Menu
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 border border-white/20 rounded-full text-zinc-300 hover:bg-white hover:text-black transition"
                  aria-label="Close Menu"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="flex flex-col gap-2 my-auto">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="hud-menu-item group flex items-center justify-between py-4 border-b border-white/10 hover:border-white/50 hover:pl-3 transition-all"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-[10px] font-mono text-zinc-500 group-hover:text-white transition">
                        {link.num}
                      </span>
                      <span className="text-xl font-semibold tracking-tight text-zinc-200 group-hover:text-white transition">
                        {link.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                ))}
              </nav>

              <div className="hud-menu-item pt-5 border-t border-white/15 flex items-center justify-between">
                <a
                  href="/Suryansh_Shukla_Resume_Final.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-black bg-white px-4 py-2 rounded-full hover:bg-zinc-200 transition"
                >
                  <FileText size={13} /> Resume PDF
                </a>
                <span className="text-[10px] font-mono text-zinc-500">© 2026</span>
              </div>
            </aside>
          </div>
        )}

        {/* Massive Background Display Word */}
        <div className="hero-bg-word pointer-events-none select-none absolute inset-x-0 top-[13%] flex justify-center z-0 overflow-hidden">
          <span className="text-[clamp(4rem,16.5vw,15.5rem)] font-extrabold uppercase tracking-tighter text-white/[0.055] leading-none whitespace-nowrap">
            SURYANSH
          </span>
        </div>

        {/* Center Large Portrait — Slow-Motion Blinking */}
        <div className="hero-portrait pointer-events-none absolute inset-x-0 bottom-0 flex justify-center items-end z-10">
          <div className="relative h-[88vh] md:h-[94vh] w-auto">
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
            <img
              src={profileClosedImg}
              alt="Suryansh Shukla Blinking"
              aria-hidden="true"
              className="animate-slow-blink absolute inset-0 h-full w-auto max-w-none object-cover object-top"
              style={{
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
          <p className="text-xs md:text-sm leading-relaxed text-zinc-200 font-normal border-l border-white/60 pl-3.5">
            I design &amp; build scalable full-stack MERN and AI web applications that are fast,
            clean, and built for real impact.
          </p>
        </div>

        {/* Right Floating SiteVoice AEC Card — BELOW background name + 160 Dense Magnetic Grains */}
        <div className="hidden lg:block absolute right-10 top-[44%] z-20 w-52 h-[220px]">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-30">
            {GRAINS.map((g) => (
              <span
                key={g.id}
                className="sitevoice-grain absolute rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.95)]"
                style={{ width: `${g.size}px`, height: `${g.size}px` }}
              />
            ))}
          </div>

          <a
            href="#work"
            className="sitevoice-card-shell animate-hud-float block w-full bg-black/60 backdrop-blur-xl border border-white/25 p-2.5 shadow-[0_0_40px_rgba(255,255,255,0.12)] hover:border-white hover:scale-105 transition-all duration-300 group overflow-hidden relative"
          >
            <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white" />
            <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white" />
            <div className="pointer-events-none opacity-0 group-hover:opacity-100 absolute inset-x-0 h-px bg-white/60 animate-scan z-20" />

            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Featured AI App
              </span>
              <ArrowUpRight size={12} className="text-zinc-400 group-hover:text-white transition" />
            </div>

            <div className="aspect-[4/3] w-full bg-zinc-950 border border-white/15 overflow-hidden mb-2.5">
              <img
                src="/sitevoice.png"
                alt="SiteVoice AEC"
                className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-110 transition-transform duration-700"
              />
            </div>

            <p className="text-xs font-bold text-white leading-tight flex items-center gap-1">
              <Asterisk size={11} /> SiteVoice AEC
            </p>
            <p className="text-[10px] font-mono text-zinc-400 mt-0.5">Concrete &amp; Copper AI</p>
          </a>
        </div>

        {/* Bottom Bar: Giant Interactive Name + Let's Talk Card */}
        <div className="relative z-20 px-6 md:px-12 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="hero-reveal cursor-crosshair">
            <h1 className="hero-name-hover text-5xl sm:text-6xl md:text-[7vw] font-extrabold uppercase tracking-tighter leading-[0.88] text-white select-none">
              SURYANSH
            </h1>
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-zinc-400 mt-2.5">
              Freelancer • Full-Stack MERN Developer
            </p>
          </div>

          <a
            href="#contact"
            className="hero-reveal flex items-center gap-3 bg-white text-black p-1.5 pr-2.5 w-fit shadow-2xl hover:bg-zinc-200 transition group"
          >
            <img
              src={profileImg}
              alt="Suryansh"
              className="w-12 h-12 object-cover object-top grayscale"
            />
            <div className="pr-2">
              <p className="text-[10px] text-zinc-500 flex items-center justify-between gap-3">
                Let&apos;s Talk <Asterisk size={10} />
              </p>
              <p className="text-xs font-bold leading-tight mt-0.5">Suryansh Shukla</p>
              <p className="text-[10px] text-zinc-600">Full-Stack Developer</p>
            </div>
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <ArrowUpRight size={15} />
            </div>
          </a>
        </div>
      </section>

      {/* FLOWING WAVY SCROLL-TRIGGER JOURNEY WRAPPER */}
      <div id="journey-wave" className="relative">
        <svg
          className="pointer-events-none hidden md:block absolute inset-0 w-full h-full z-0 opacity-35"
          viewBox="0 0 1200 2600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 600 0 C 980 260, 220 520, 600 780 C 980 1040, 220 1300, 600 1560 C 980 1820, 220 2080, 600 2340 L 600 2600"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="2"
          />
          <path
            ref={wavePathRef}
            d="M 600 0 C 980 260, 220 520, 600 780 C 980 1040, 220 1300, 600 1560 C 980 1820, 220 2080, 600 2340 L 600 2600"
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.65))" }}
          />
        </svg>

        {/* ABOUT & EXPERIENCE (TRUE 3D ENVELOPE OPEN + FALLING WHITE ROSE PETALS) */}
        <section
          id="about"
          className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-24 border-b border-white/10"
        >
          <div className="reveal-up border-b border-white/10 pb-5 mb-12">
            <h2 className="section-heading-interactive text-2xl md:text-4xl font-bold tracking-tight">
              About &amp; Background
            </h2>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mt-1.5">
              01 — Experience
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5 reveal-up envelope-wrapper relative">
              <div
                onClick={() => setExpOpen(true)}
                onMouseEnter={() => setExpOpen(true)}
                className={`relative border bg-white/[0.03] backdrop-blur-xl overflow-hidden transition-all duration-700 cursor-pointer ${
                  expOpen
                    ? "border-white/55 shadow-[0_0_40px_rgba(255,255,255,0.12)]"
                    : "border-white/20"
                }`}
              >
                <div
                  className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-24 z-30 border-b border-white/30 bg-gradient-to-b from-zinc-900 to-black/95 flex items-center justify-center ${
                    expOpen ? "opened" : "closed"
                  }`}
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                >
                  <span className="w-7 h-7 rounded-full border border-white/50 bg-black flex items-center justify-center text-[8px] font-mono text-white/90 -mt-3 shadow-[0_0_12px_rgba(255,255,255,0.3)]">
                    SS
                  </span>
                </div>

                <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
                  {expOpen &&
                    WHITE_PETALS.map((petal) => (
                      <span
                        key={petal.id}
                        className="animate-white-petal absolute top-0 rounded-tl-full rounded-br-full bg-gradient-to-br from-white via-zinc-100 to-white/40"
                        style={{
                          left: petal.left,
                          width: `${petal.size}px`,
                          height: `${petal.size * 0.65}px`,
                          animationDelay: petal.delay,
                          animationDuration: petal.dur,
                          transform: `rotate(${petal.rot}deg)`,
                        }}
                      />
                    ))}
                </div>

                <span className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-white z-20" />
                <span className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-white z-20" />

                <div className="relative z-10 p-6">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-2">
                    Work Experience
                  </p>
                  <h3 className="text-xl font-bold mb-0.5">Web Development Intern</h3>
                  <p className="text-xs text-zinc-300 mb-4">Tek Circles</p>

                  <div
                    className={`transition-all duration-700 ease-out overflow-hidden ${
                      expOpen
                        ? "max-h-96 opacity-100 translate-y-0"
                        : "max-h-0 opacity-0 translate-y-6"
                    }`}
                  >
                    <ul className="space-y-2.5 text-xs text-zinc-200 leading-relaxed pt-3 border-t border-white/15">
                      <li className="flex gap-2">
                        <CheckCircle2 size={14} className="text-white shrink-0 mt-0.5" />
                        Built responsive user interfaces using modern frontend standards and semantic
                        HTML/CSS.
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 size={14} className="text-white shrink-0 mt-0.5" />
                        Collaborated with the team to implement and enhance core web application
                        workflows.
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 size={14} className="text-white shrink-0 mt-0.5" />
                        Debugged codebases and ran functional testing to optimize performance and UX.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="edu-vfx-card relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between p-5 border border-white/15 bg-black/55 backdrop-blur-md gap-3 hover:border-white/60 hover:bg-white/[0.04] transition group"
                >
                  <div className="pointer-events-none opacity-0 group-hover:opacity-100 absolute inset-x-0 h-px bg-white/40 animate-scan" />
                  <div>
                    <p className="text-[11px] font-mono text-zinc-500 mb-0.5">{edu.period}</p>
                    <h4 className="text-base md:text-lg font-bold group-hover:translate-x-1 transition-transform">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-zinc-400">{edu.org}</p>
                  </div>
                  <span
                    className="edu-score-counter text-base md:text-lg font-mono font-bold border border-white/25 bg-white/[0.04] px-3.5 py-1.5 w-fit text-white"
                    data-target={edu.target}
                    data-decimals={edu.decimals}
                    data-prefix={edu.prefix}
                    data-suffix={edu.suffix}
                  >
                    {edu.prefix}0{edu.suffix}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED BUILDS — NON-STOP 3D REVOLVING CAROUSEL */}
        <section
          id="work"
          className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-24 border-b border-white/10 overflow-hidden"
        >
          <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-5 mb-8 gap-3">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-400 mb-1.5">
                Selected Works // Live Production
              </p>
              <h2 className="section-heading-interactive text-2xl md:text-4xl font-bold tracking-tight">
                Featured Builds
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCarouselPaused((prev) => !prev)}
                className="flex items-center gap-1.5 text-[11px] font-mono border border-white/25 px-3 py-1.5 hover:bg-white hover:text-black transition"
              >
                {carouselPaused ? <Play size={11} /> : <Pause size={11} />}
                {carouselPaused ? "Resume Orbit" : "Pause Orbit"}
              </button>
              <span className="text-[11px] font-mono text-zinc-400">
                Select any project to view details
              </span>
            </div>
          </div>

          <div className="carousel-scene relative w-full h-[430px] md:h-[460px] flex items-center justify-center">
            <div className={`carousel-ring relative w-full h-full ${carouselPaused ? "paused" : ""}`}>
              {PROJECTS.map((p, idx) => {
                const angle = idx * (360 / PROJECTS.length);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveProject(p)}
                    style={{
                      transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(clamp(155px, 27vw, 330px))`,
                    }}
                    className="carousel-item w-[250px] sm:w-[285px] md:w-[305px] text-left border border-white/25 bg-[#0a0a0a]/90 backdrop-blur-md overflow-hidden shadow-[0_0_35px_rgba(255,255,255,0.08)] hover:border-white hover:shadow-[0_0_50px_rgba(255,255,255,0.24)] transition-all group focus:outline-none"
                  >
                    <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white z-20" />
                    <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white z-20" />
                    <div className="h-36 w-full bg-zinc-950 border-b border-white/10 relative overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-110 transition-transform duration-700"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[9px] font-mono bg-black/80 border border-white/20 px-2 py-0.5 tracking-widest">
                        {p.badge}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-mono text-zinc-400 mb-1">{p.category}</p>
                      <h3 className="text-base font-bold mb-1.5 line-clamp-2">{p.title}</h3>
                      <p className="text-xs text-zinc-400 line-clamp-2 mb-3">{p.summary}</p>
                      <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-[10px] font-mono text-white">
                        <span className="flex items-center gap-1.5">
                          <ExternalLink size={11} /> View Details
                        </span>
                        <ArrowUpRight size={13} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS (NO BOXES — CLEAN TEXT WITH ZOOM-IN HOVER) */}
        <section
          id="skills"
          className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-24 border-b border-white/10"
        >
          <div className="reveal-up flex items-end justify-between border-b border-white/10 pb-5 mb-8">
            <h2 className="section-heading-interactive text-2xl md:text-4xl font-bold tracking-tight">
              Technical Skills
            </h2>
          </div>

          <div className="border-t border-white/10">
            {SKILLS.map((s) => {
              const IconComp = s.icon;
              return (
                <div
                  key={s.index}
                  className="skill-kinetic-row relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between py-5 border-b border-white/10 gap-4 hover:bg-white/[0.025] px-3 transition-all group"
                >
                  <div className="pointer-events-none opacity-0 group-hover:opacity-100 absolute inset-y-0 left-0 w-0.5 bg-white transition-opacity" />
                  <div className="flex items-center gap-5">
                    <span className="text-[11px] font-mono text-zinc-500 group-hover:text-white transition">
                      {s.index}
                    </span>

                    <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border border-dashed border-white/25 group-hover:border-white animate-orbit-spin transition-colors">
                        <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white" />
                      </div>
                      <IconComp
                        size={16}
                        className="text-white/90 group-hover:scale-115 transition-transform"
                      />
                    </div>

                    <h3 className="text-base md:text-lg font-bold group-hover:translate-x-1 transition-transform">
                      {s.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 md:justify-end md:max-w-md">
                    {s.itemsList.map((item, idx) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-3 text-xs md:text-sm text-zinc-300 hover:text-white hover:scale-125 origin-center transition-all duration-200 cursor-default"
                      >
                        <span>{item}</span>
                        {idx < s.itemsList.length - 1 && (
                          <span className="text-zinc-600 text-[10px] pointer-events-none">•</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* LET'S TALK — NO OUTER BOX, FULL-SCREEN DIRECTIONAL CHOREOGRAPHY */}
        <section
          id="contact"
          className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-28"
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full border border-dashed border-white/10 animate-dash-spin" />
          <div className="pointer-events-none absolute top-1/2 left-1/2 w-[340px] h-[340px] rounded-full border border-white/15 animate-radar" />
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 w-[340px] h-[340px] rounded-full border border-white/20 animate-radar"
            style={{ animationDelay: "1.8s" }}
          />

          <div className="reveal-up relative z-10 text-center mb-10">
            <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-zinc-400 mb-2">
              04 — Establish Connection
            </p>
            <h2 className="hero-name-hover text-4xl md:text-6xl font-extrabold tracking-tighter cursor-crosshair select-none">
              Let&apos;s Talk
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 mt-3">
              Open to software development internships, job opportunities, and freelance projects.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="contact-field-left w-full bg-white/[0.04] backdrop-blur-md border border-white/25 px-4 py-3.5 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-white focus:bg-white/[0.07] transition"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="contact-field-right w-full bg-white/[0.04] backdrop-blur-md border border-white/25 px-4 py-3.5 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-white focus:bg-white/[0.07] transition"
              />
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute inset-0 flex z-0">
                <div className="contact-split-left w-1/2 h-full bg-white/[0.04] backdrop-blur-md border border-r-0 border-white/25" />
                <div className="contact-split-right w-1/2 h-full bg-white/[0.04] backdrop-blur-md border border-l-0 border-white/25" />
              </div>
              <select
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                className="contact-split-select relative z-10 w-full bg-transparent px-4 py-3.5 text-sm focus:outline-none"
              >
                <option value="Placement / Job" className="bg-black text-white">
                  Placement / Job Opportunity
                </option>
                <option value="Freelance Project" className="bg-black text-white">
                  Freelance Project
                </option>
                <option value="Other" className="bg-black text-white">
                  Other
                </option>
              </select>
            </div>

            <textarea
              rows="4"
              required
              placeholder="Tell me about the role or project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="contact-field-zoom-out w-full bg-white/[0.04] backdrop-blur-md border border-white/25 px-4 py-3.5 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-white focus:bg-white/[0.07] transition"
            />

            <button
              type="submit"
              disabled={status.loading}
              className="contact-field-emerge btn-kinetic relative overflow-hidden w-full bg-white text-black hover:bg-zinc-200 py-3.5 text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition disabled:opacity-50"
            >
              <span className="btn-sweep pointer-events-none absolute inset-y-0 left-0 w-16 bg-black/15 -translate-x-full" />
              <Send size={15} /> {status.loading ? "Transmitting..." : "Send Message"}
            </button>
            {status.msg && (
              <p className={`text-xs text-center mt-2 ${status.error ? "text-red-400" : "text-white"}`}>
                {status.msg}
              </p>
            )}
          </form>
        </section>
      </div>

      {/* TRANSPARENT GLASSMORPHIC PROJECT MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[100] bg-black/45 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-jarvis-glass relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white/[0.04] backdrop-blur-xl border border-white/30 shadow-[0_0_70px_rgba(255,255,255,0.12)] p-6 md:p-8"
          >
            <span className="pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-white" />
            <span className="pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-white" />
            <span className="pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-white" />
            <span className="pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-white" />

            <div className="flex items-start justify-between gap-4 border-b border-white/20 pb-4 mb-5">
              <div>
                <p className="text-[10px] font-mono tracking-[0.2em] text-zinc-300 uppercase mb-1">
                  {activeProject.badge} • {activeProject.category}
                </p>
                <h3 className="text-xl md:text-3xl font-bold tracking-tight text-white">
                  {activeProject.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="p-2 border border-white/30 text-white hover:bg-white hover:text-black transition"
                aria-label="Close Modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="h-48 md:h-56 w-full bg-black/50 border border-white/20 overflow-hidden mb-5 relative">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover grayscale contrast-110"
              />
              <span className="absolute bottom-3 left-3 text-[11px] font-mono bg-black/75 backdrop-blur border border-white/25 px-2.5 py-1">
                {activeProject.visualLabel}
              </span>
            </div>

            <p className="text-sm text-zinc-100 leading-relaxed mb-5">{activeProject.summary}</p>

            <div className="mb-5">
              <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-300 mb-2.5">
                System Architecture &amp; Key Points
              </p>
              <ul className="space-y-2 text-xs md:text-sm leading-relaxed">
                {activeProject.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex gap-2 p-2 border border-transparent hover:border-white/50 hover:bg-white/10 text-zinc-200 hover:text-white transition-all duration-200 cursor-default"
                  >
                    <span className="font-mono shrink-0">?</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/20 pt-4 mb-6">
              <p className="text-[10px] font-mono text-zinc-300 mb-1.5">TECH STACK</p>
              <p className="text-xs text-white">{activeProject.tech}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="btn-kinetic relative overflow-hidden flex items-center gap-2 border border-white/40 bg-black/50 px-4 py-2.5 text-[11px] font-mono uppercase tracking-wider text-white hover:bg-white hover:text-black hover:shadow-[0_0_22px_rgba(255,255,255,0.45)] transition-all"
              >
                <span className="btn-sweep pointer-events-none absolute inset-y-0 left-0 w-10 bg-white/30 -translate-x-full" />
                <GithubIcon size={14} /> View GitHub Source
              </a>
              {activeProject.live !== "#" && (
                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kinetic relative overflow-hidden flex items-center gap-2 bg-white text-black px-4 py-2.5 text-[11px] font-mono font-bold uppercase tracking-wider hover:bg-zinc-200 hover:shadow-[0_0_22px_rgba(255,255,255,0.45)] transition-all"
                >
                  <span className="btn-sweep pointer-events-none absolute inset-y-0 left-0 w-10 bg-black/20 -translate-x-full" />
                  <Globe size={14} /> Launch Live Demo <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ANIMATED FOOTER */}
      <footer className="relative z-10 border-t border-white/10 px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-zinc-400">
        <p className="font-mono">© 2026 Suryansh Shukla</p>
        <div className="flex items-center gap-3">
          <a
            href="mailto:suryanshshukla2122m@gmail.com"
            className="social-icon-btn flex items-center gap-2 border border-white/20 bg-white/[0.03] px-3.5 py-1.5 rounded-full text-white"
          >
            <Mail size={13} /> Email
          </a>
          <a
            href="https://github.com/suryanshshukla2122m-max"
            target="_blank"
            rel="noreferrer"
            className="social-icon-btn flex items-center gap-2 border border-white/20 bg-white/[0.03] px-3.5 py-1.5 rounded-full text-white"
          >
            <GithubIcon size={13} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/suryansh-shukla-537b31255"
            target="_blank"
            rel="noreferrer"
            className="social-icon-btn flex items-center gap-2 border border-white/20 bg-white/[0.03] px-3.5 py-1.5 rounded-full text-white"
          >
            <LinkedinIcon size={13} /> LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}