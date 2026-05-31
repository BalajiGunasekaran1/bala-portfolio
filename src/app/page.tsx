"use client";

import { useState, useEffect, useRef } from "react";
import { Home as HomeIcon, User, Briefcase, FolderOpen, Sun, Moon, Code2 } from "lucide-react";
import {
  SiJavascript, SiTypescript, SiPhp,
  SiReact, SiNextdotjs, SiTailwindcss, SiBootstrap, SiAlpinedotjs,
  SiLaravel, SiNodedotjs,
  SiMysql, SiMongodb,
} from "react-icons/si";
import { useTheme } from "next-themes";

/* ── Instagram SVG ── */
function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

// Inline brand SVGs (lucide v0.400+ removed brand icons)
function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// ─── Data ────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: "retroparadise-landing",
    name: "RetroParadise",
    type: "Landing Page · Gaming Lounge",
    description:
      "Landing page for Chennai's premier gaming lounge — PS5, PS4, PS2 & a full Racing Simulator. Built to capture the neon arcade vibe and drive online bookings.",
    color: "#7c3aed",
    bg: "#f5f3ff",
    letter: "R",
    image: "/rp-landing-page.jpg",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    id: "retroparadise-dashboard",
    name: "RP Booking & Dashboard",
    type: "Internal System · Analytics",
    description:
      "Full-featured booking system and operations dashboard for RetroParadise. Covers slot reservations, real-time sales tracking, stock management, and business reports.",
    color: "#db2777",
    bg: "#fdf2f8",
    letter: "R",
    image: "/rp-dashboard.jpg",
    tags: ["Laravel", "Livewire", "Bootstrap", "Alpine.js"],
  },
  {
    id: "agape-designs",
    name: "Agape Designs",
    type: "Landing Page · Creative Agency",
    description:
      "Digital presence for a Maldives-based creative agency offering branding, social media marketing, graphic design, web development, and 2D animation.",
    color: "#ea580c",
    bg: "#fff7ed",
    letter: "A",
    image: "/agape-designs.jpg",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    id: "batelli-shipping",
    name: "Batelii Shipping & Logistics",
    type: "Landing Page · Logistics",
    description:
      "Corporate website for an Indian Ocean logistics company delivering integrated supply chain solutions — freight forwarding, NVOCC, inter-island distribution across 300+ Maldivian islands.",
    color: "#0284c7",
    bg: "#f0f9ff",
    letter: "B",
    image: "/batelli-shipping.jpg",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    id: "smart-accounts",
    name: "Smart Accounts Services",
    type: "Landing Page · Accounting",
    description:
      "Professional landing page for an accounting services firm, showcasing bookkeeping, tax consultation, financial reporting, and business advisory solutions.",
    color: "#16a34a",
    bg: "#f0fdf4",
    letter: "S",
    image: "/sas-accounts.jpg",
    tags: ["Laravel", "Livewire", "Filament"],
  },
];

const EXPERIENCE = [
  {
    id: "design-gallery",
    company: "Design Gallery P Ltd",
    role: "Full Stack Developer",
    period: "Nov 2022 – Present",
    location: "Maldives",
    current: true,
    color: "#7c3aed",
    bg: "#f5f3ff",
    letter: "D",
    points: [
      "Design, build, and maintain client websites end-to-end — from UI implementation to server-side logic and database integration.",
      "Develop and optimise RESTful APIs and backend services consumed by frontend applications.",
      "Monitor and maintain live websites, ensuring security, performance, and reliability are consistently upheld.",
    ],
  },
  {
    id: "ascentya",
    company: "Ascentya R&D P Ltd",
    role: "Junior Developer",
    period: "Sep 2021 – Oct 2022",
    location: "Chennai, India",
    current: false,
    color: "#0284c7",
    bg: "#f0f9ff",
    letter: "A",
    points: [
      "Implemented software features and functionalities aligned with project requirements and technical specifications.",
      "Designed and developed APIs for seamless consumption by frontend applications across multiple projects.",
    ],
  },
];

const EDUCATION = [
  {
    id: "mca",
    degree: "MCA",
    full: "Master of Computer Applications",
    college: "DG Vaishnav College",
    period: "2018 – 2021",
    color: "#7c3aed",
    bg: "#f5f3ff",
    letter: "M",
  },
  {
    id: "bsc",
    degree: "B.Sc PCA",
    full: "Physics with Computer Applications",
    college: "DG Vaishnav College",
    period: "2016 – 2018",
    color: "#0284c7",
    bg: "#eff6ff",
    letter: "B",
  },
];

const SKILLS = [
  {
    category: "Languages",
    accent: "#f0db4f",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "#f0db4f" },
      { name: "TypeScript", icon: SiTypescript,  color: "#3178c6" },
      { name: "PHP",        icon: SiPhp,         color: "#8993be" },
    ],
  },
  {
    category: "Frontend",
    accent: "#61dafb",
    items: [
      { name: "React",       icon: SiReact,       color: "#61dafb" },
      { name: "Next.js",     icon: SiNextdotjs,   color: "#ffffff" },
      { name: "Tailwind CSS",icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Bootstrap",   icon: SiBootstrap,   color: "#7952b3" },
      { name: "Alpine.js",   icon: SiAlpinedotjs, color: "#8bc0d0" },
    ],
  },
  {
    category: "Backend",
    accent: "#ff2d20",
    items: [
      { name: "Laravel", icon: SiLaravel,  color: "#ff2d20" },
      { name: "Node.js", icon: SiNodedotjs, color: "#68a063" },
    ],
  },
  {
    category: "Database",
    accent: "#00758f",
    items: [
      { name: "MySQL",   icon: SiMysql,   color: "#00758f" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
    ],
  },
];

// ─── Hook ─────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── Typewriter hook ──────────────────────────────────────────────────────────

function useTypewriter(words: string[], typingSpeed = 90, pauseMs = 1800, deletingSpeed = 50) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const current = words[wordIndex];

    if (phase === "typing") {
      if (text.length < current.length) {
        const t = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("pausing"), pauseMs);
        return () => clearTimeout(t);
      }
    }

    if (phase === "pausing") {
      setPhase("deleting");
    }

    if (phase === "deleting") {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), deletingSpeed);
        return () => clearTimeout(t);
      } else {
        setWordIndex((i) => (i + 1) % words.length);
        setPhase("typing");
      }
    }
  }, [text, phase, wordIndex, words, typingSpeed, pauseMs, deletingSpeed]);

  return text;
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const sections = ["home","about","experience","education","skills","projects","contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(`#${e.target.id}`); });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { href: "#home",       icon: HomeIcon,   label: "Home"       },
    { href: "#about",      icon: User,       label: "About"      },
    { href: "#experience", icon: Briefcase,  label: "Experience" },
    { href: "#skills",     icon: Code2,      label: "Skills"     },
    { href: "#projects",   icon: FolderOpen, label: "Projects"   },
  ];

  const socials = [
    { href: "https://github.com/BalajiGunasekaran1",                   icon: GithubIcon,    label: "GitHub"    },
    { href: "https://www.linkedin.com/in/balaji-g-384ab415b",          icon: LinkedinIcon,  label: "LinkedIn"  },
    { href: "https://www.instagram.com/bala.2x/",                      icon: InstagramIcon, label: "Instagram" },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="nav-pill rounded-2xl shadow-lg flex items-center gap-1 px-2 py-2">

        {/* Logo */}
        <a
          href="#home"
          className="w-8 h-8 rounded-xl bg-zinc-900 dark:bg-white flex items-center justify-center text-white dark:text-zinc-900 text-[11px] font-bold tracking-tight hover:opacity-80 transition-opacity mr-1"
        >
          BG
        </a>

        {/* Divider */}
        <span className="w-px h-5 bg-zinc-200 dark:bg-zinc-700 mx-1" />

        {/* Nav icons */}
        {navLinks.map(({ href, icon: Icon, label }) => (
          <a
            key={href}
            href={href}
            title={label}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150 ${
              active === href
                ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900"
                : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <Icon size={17} />
          </a>
        ))}

        {/* Divider */}
        <span className="w-px h-5 bg-zinc-200 dark:bg-zinc-700 mx-1" />

        {/* Social icons */}
        {socials.map(({ href, icon: Icon, label }) => (
          <a
            key={label}
            href={href}
            title={label}
            target={href !== "#" ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-150"
          >
            <Icon size={16} />
          </a>
        ))}

        {/* Divider */}
        <span className="w-px h-5 bg-zinc-200 dark:bg-zinc-700 mx-1" />

        {/* Dark mode toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title="Toggle theme"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-150"
        >
          {mounted ? (
            theme === "dark" ? <Sun size={17} /> : <Moon size={17} />
          ) : (
            <Moon size={17} />
          )}
        </button>
      </nav>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const role = useTypewriter(
    ["Full Stack Developer", "React Developer", "Laravel Developer", "UI/UX Enthusiast"],
    85,
    2000,
    45
  );

  return (
    <section id="home" className="pt-28 pb-3 px-4 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <div className="card p-6 sm:p-8 flex flex-col items-center text-center gap-4 sm:flex-row sm:text-left sm:items-center sm:gap-8">

          {/* Avatar — bigger */}
          <div className="shrink-0">
            {!imgError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/bala-avatar.png"
                alt="Balaji Gunasekaran"
                onError={() => setImgError(true)}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover shadow-lg"
              />
            ) : (
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-600 flex items-center justify-center shadow-lg select-none">
                <span className="text-white text-3xl font-bold tracking-tight">BG</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight">
              Balaji Gunasekaran
            </h1>

            {/* Typewriter role */}
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium mt-1.5 h-5">
              {role}
              <span className="inline-block w-0.5 h-4 bg-zinc-400 dark:bg-zinc-500 ml-0.5 align-middle typewriter-cursor" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function AboutSection() {
  const { ref, visible } = useInView();

  return (
    <section id="about" className="py-3 px-4 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <div
          ref={ref}
          className={`card p-6 sm:p-7 fade-up ${visible ? "visible" : ""}`}
        >
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
            • About
          </span>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-2 mb-3">
            Building things for the web
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
            A Full stack developer with 4+ years of experience building web products —
            from gaming lounges and creative agencies to logistics platforms across the india and beyond.
            I love crafting clean, end-to-end solutions with React on the front and Laravel on the back.
            When I&apos;m not pushing commits, you&apos;ll catch me at playing on a PS5,
            binge-watching <em>Movies</em> or <em>Series</em>, and dreaming up the next big build.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Open to Freelance", "Remote Friendly"].map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 rounded-full px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function ExperienceSection() {
  const { ref, visible } = useInView();

  return (
    <section id="experience" className="py-3 px-4 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <div
          ref={ref}
          className={`card p-6 sm:p-7 fade-up ${visible ? "visible" : ""}`}
        >
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
            • Experience
          </span>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-2 mb-5">
            Where I&apos;ve worked
          </h2>

          <div className="relative">
            <div className="absolute left-5 top-2 bottom-2 w-px bg-zinc-100 dark:bg-zinc-800 hidden sm:block" />
            <div className="flex flex-col gap-6">
              {EXPERIENCE.map((job) => (
                <div key={job.id} className="flex gap-4 sm:gap-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold shadow-sm z-10"
                    style={{ background: job.bg, color: job.color }}
                  >
                    {job.letter}
                  </div>
                  <div className="flex-1 min-w-0 pb-1">
                    <div className="flex flex-wrap items-start justify-between gap-1">
                      <div>
                        <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-tight">{job.company}</p>
                        <p className="text-xs font-semibold mt-0.5" style={{ color: job.color }}>{job.role}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        {job.current && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-full px-2 py-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
                            Current
                          </span>
                        )}
                        <span className="text-[11px] text-zinc-400 dark:text-zinc-500 font-medium whitespace-nowrap">{job.period}</span>
                        <span className="text-[11px] text-zinc-400 dark:text-zinc-500">{job.location}</span>
                      </div>
                    </div>
                    <ul className="mt-2.5 flex flex-col gap-1.5">
                      {job.points.map((pt, i) => (
                        <li key={i} className="flex gap-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: job.color }} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────

function EducationSection() {
  const { ref, visible } = useInView();

  return (
    <section id="education" className="py-3 px-4 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <div
          ref={ref}
          className={`card p-6 sm:p-7 fade-up ${visible ? "visible" : ""}`}
        >
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
            • Education
          </span>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-2 mb-5">
            Academic background
          </h2>
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {EDUCATION.map((edu) => (
              <li key={edu.id}>
                <div className="flex items-center gap-4 py-4 px-2 -mx-2 project-row rounded-xl">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold shadow-sm"
                    style={{ background: edu.bg, color: edu.color }}
                  >
                    {edu.letter}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">
                          {edu.degree}
                          <span className="font-normal text-zinc-500 dark:text-zinc-400"> — {edu.full}</span>
                        </p>
                        <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium mt-0.5">{edu.college}</p>
                      </div>
                      <span
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap"
                        style={{ background: edu.bg, color: edu.color }}
                      >
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function SkillsSection() {
  const { ref, visible } = useInView();

  return (
    <section id="skills" className="py-3 px-4 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <div
          ref={ref}
          className={`card p-6 sm:p-7 fade-up ${visible ? "visible" : ""}`}
        >
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
            • Tech Stack
          </span>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-2 mb-6">
            What I work with
          </h2>

          <div className="flex flex-col gap-7">
            {SKILLS.map(({ category, accent, items }) => (
              <div key={category}>
                {/* Category header with accent underline */}
                <div className="mb-4">
                  <h3 className="text-base font-bold" style={{ color: accent }}>{category}</h3>
                  <div className="mt-1 h-0.5 w-12 rounded-full" style={{ background: accent }} />
                </div>

                {/* Pill grid */}
                <div className="flex flex-wrap gap-2.5">
                  {items.map(({ name, icon: Icon, color }) => (
                    <div
                      key={name}
                      className="inline-flex items-center gap-2.5 bg-zinc-900 dark:bg-zinc-800 border border-zinc-800 dark:border-zinc-700 px-4 py-2.5 rounded-xl shadow-sm hover:scale-105 hover:shadow-md transition-all duration-200 cursor-default"
                    >
                      <Icon size={19} style={{ color }} />
                      <span className="text-white text-sm font-medium">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function ProjectsSection() {
  const { ref, visible } = useInView();

  return (
    <section id="projects" className="py-3 px-4 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <div
          ref={ref}
          className={`card p-6 sm:p-7 fade-up ${visible ? "visible" : ""}`}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">• Projects</span>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-1">My Works</h2>
            </div>
            <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">{PROJECTS.length} projects</span>
          </div>

          <ul className="flex flex-col gap-3">
            {PROJECTS.map((project) => (
              <li key={project.id} className="rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden transition-all duration-200 hover:border-zinc-200 dark:hover:border-zinc-700 hover:shadow-md">

                {/* Project image */}
                <div className="w-full h-36 sm:h-44 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Project info */}
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold shadow-sm"
                      style={{ background: project.bg, color: project.color }}
                    >
                      {project.letter}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">{project.name}</p>
                      <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium mt-0.5">{project.type}</p>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: project.bg, color: project.color }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const { ref, visible } = useInView();

  return (
    <footer id="contact" className="py-3 pb-10 px-4 sm:px-5">
      <div className="max-w-2xl mx-auto">
        <div
          ref={ref}
          className={`card p-6 sm:p-7 fade-up ${visible ? "visible" : ""}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">• Follow Me</span>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Find me on the internet</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <a href="https://github.com/BalajiGunasekaran1" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-semibold hover:bg-zinc-900 hover:text-white hover:border-zinc-900 dark:hover:bg-white dark:hover:text-zinc-900 dark:hover:border-white transition-all duration-200 shadow-sm">
                <GithubIcon size={16} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/balaji-g-384ab415b" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 shadow-sm">
                <LinkedinIcon size={16} /> LinkedIn
              </a>
              <a href="https://www.instagram.com/bala.2x/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-semibold hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-all duration-200 shadow-sm">
                <InstagramIcon size={16} /> Instagram
              </a>
            </div>
          </div>
          <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400 dark:text-zinc-500">
            <p>© 2025 Balaji Gunasekaran. All rights reserved.</p>
            <p>Full Stack Developer · MCA Graduate</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "var(--bg)" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}
