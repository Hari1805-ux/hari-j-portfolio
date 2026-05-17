import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
  Code2,
  Brain,
  Database,
  Wrench,
  Bot,
  GraduationCap,
} from "lucide-react";
import Nav from "@/components/portfolio/Nav";
import Orbs from "@/components/portfolio/Orbs";
import { useReveal } from "@/hooks/use-reveal";
import hariPhoto from "@/assets/hari.jpg";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

function Portfolio() {
  useReveal();

  // Smooth-scroll for anchor nav
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!t) return;
      const id = t.getAttribute("href")!.slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <Orbs />
      <Nav />
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer className="relative z-10 text-center text-sm text-muted-foreground py-10">
        Crafted with care by <span className="font-display italic gradient-text">Hari J.</span> · Chennai · 2026
      </footer>
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="hero" className="grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center min-h-[80vh]">
      <div className="reveal">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs mb-6">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for opportunities
        </div>
        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight">
          Hari <br />
          <span className="italic gradient-text">Jothivel.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-foreground/70 max-w-xl">
          Full-Stack Developer & Data Science Engineer
        </p>
        <p className="mt-4 text-base text-foreground/60 max-w-xl leading-relaxed">
          I build expressive web apps and turn messy data into clean,
          useful intelligence — from FastAPI dashboards to NLP topic models
          and React interfaces that feel alive.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <CTA href="#projects" variant="primary">
            View My Work <ArrowUpRight className="size-4" />
          </CTA>
          <CTA href="#contact">Say Hello</CTA>
          <CTA href="https://github.com/Hari1805-ux" external>
            <Github className="size-4" /> GitHub
          </CTA>
        </div>
      </div>

      <div className="reveal">
        <div className="glass-strong hover-lift rounded-3xl p-7 relative">
          <div className="absolute -top-3 -right-3 glass rounded-full px-3 py-1 text-[11px] font-medium">
            <Sparkles className="size-3 inline -mt-0.5 mr-1 text-[var(--accent-blue)]" />
            Chennai, India
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Enlarge profile photo"
            className="relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-blue)] rounded-2xl"
          >
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#4f7cff] via-[#b06aff] to-[#ff9ec7] blur-md opacity-70" />
            <img
              src={hariPhoto}
              alt="Hari Jothivel"
              className="relative size-24 rounded-2xl object-cover border-2 border-white/80 shadow-lg transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </button>
          <h3 className="mt-5 font-display text-2xl">Hari Jothivel</h3>
          <p className="text-sm text-foreground/60">B.E CSE · Class of 2026</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { n: "4+", l: "Projects" },
              { n: "4", l: "Internships" },
              { n: "5", l: "Certifications" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-xl py-3 text-center">
                <div className="font-display text-2xl gradient-text">{s.n}</div>
                <div className="text-[11px] text-foreground/60 mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {["React", "FastAPI", "Python", "MongoDB", "NLP", "Docker"].map((t) => (
              <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-white/60 border border-white/80 text-foreground/70">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {open && <PhotoLightbox onClose={() => setOpen(false)} />}
    </section>
  );
}

function PhotoLightbox({ onClose }: { onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-white/30 backdrop-blur-2xl animate-in fade-in duration-300"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-6 right-6 glass-strong size-11 rounded-full flex items-center justify-center hover-lift"
      >
        <X className="size-5" />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative animate-in zoom-in-95 duration-500"
      >
        <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#4f7cff] via-[#b06aff] to-[#ff9ec7] blur-2xl opacity-60" />
        <img
          src={hariPhoto}
          alt="Hari Jothivel"
          className="relative max-h-[80vh] max-w-[88vw] rounded-3xl object-contain border-2 border-white/80 shadow-2xl"
        />
      </div>
    </div>
  );
}

function CTA({
  href,
  children,
  variant = "ghost",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
}) {
  const base =
    "inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all hover-lift";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-[#4f7cff] to-[#b06aff] text-white shadow-lg shadow-[#4f7cff]/25"
      : "glass-strong text-foreground hover:bg-white/80";
  return (
    <a href={href} className={`${base} ${styles}`} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

/* ---------------- SECTION HEADING ---------------- */
function SectionHead({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="reveal mb-10">
      <div className="text-xs uppercase tracking-[0.2em] text-[var(--accent-blue)] mb-3">{kicker}</div>
      <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-3 text-foreground/60 max-w-2xl">{sub}</p>}
    </div>
  );
}

/* ---------------- SKILLS ---------------- */
function Skills() {
  return (
    <section id="skills" className="mt-32">
      <SectionHead
        kicker="Skills"
        title={<>What I work <span className="italic gradient-text">with.</span></>}
      />
      <div className="grid md:grid-cols-3 gap-4">
        <SkillCard icon={<Code2 />} title="Core Dev" items={["Python", "FastAPI", "React.js", "Node.js", "Express", "Vite"]} />
        <SkillCard icon={<Brain />} title="AI / NLP" items={["Scikit-learn", "NLTK", "SpaCy", "TF-IDF", "LDA", "OpenCV"]} />
        <SkillCard icon={<Database />} title="Databases" items={["MongoDB", "MySQL", "SQL", "DBeaver", "Mongo Compass"]} />
        <div className="md:col-span-2">
          <SkillCard icon={<Wrench />} title="Tools & DevOps" items={["Git", "GitHub", "Docker", "Jenkins", "VS Code", "Postman", "IntelliJ", "Jira", "Confluence"]} />
        </div>
        <SkillCard icon={<Bot />} title="Automation" items={["Pandas", "NumPy", "Google Sheets API", "Email Automation", "RPA"]} />
      </div>
    </section>
  );
}

function SkillCard({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="reveal glass hover-lift rounded-2xl p-6 h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="size-10 rounded-xl bg-gradient-to-br from-[#4f7cff]/15 to-[#b06aff]/15 flex items-center justify-center text-[var(--accent-blue)] [&>svg]:size-5">
          {icon}
        </div>
        <h3 className="font-display text-xl">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((i) => (
          <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-white/55 border border-white/70 text-foreground/75">
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- EXPERIENCE ---------------- */
const EXPERIENCE = [
  {
    company: "Geakminds Technologies",
    period: "Jan 2026 – Mar 2026",
    role: "NLP / Data Science Intern",
    desc: "Built a topic-modeling pipeline using TF-IDF & LDA, deployed via a FastAPI analytics dashboard surfacing customer complaint themes.",
  },
  {
    company: "Delphin Associates",
    period: "Jun – Jul 2025",
    role: "Full-Stack Intern",
    desc: "Shipped an end-to-end app on React (Vite) + FastAPI + MongoDB — auth, CRUD flows, and a clean responsive UI.",
  },
  {
    company: "Znifa Technologies",
    period: "Jun – Jul 2025",
    role: "Java + AI Intern",
    desc: "Worked on Core Java services with AI integrations to automate document parsing and classification tasks.",
  },
  {
    company: "Mentarro",
    period: "Jun – Jul 2024",
    role: "Web Developer Intern",
    desc: "Built React + Node.js + Express features with a focus on accessible, responsive UI components.",
  },
];

function Experience() {
  return (
    <section id="experience" className="mt-32">
      <SectionHead
        kicker="Experience"
        title={<>Where I've <span className="italic gradient-text">built.</span></>}
      />
      <div className="grid md:grid-cols-2 gap-4">
        {EXPERIENCE.map((e) => (
          <div key={e.company} className="reveal glass border-top-reveal hover-lift rounded-2xl p-6">
            <div className="flex justify-between items-start gap-4">
              <h3 className="font-display text-xl">{e.company}</h3>
              <span className="text-[11px] text-foreground/55 whitespace-nowrap mt-1.5">{e.period}</span>
            </div>
            <p className="text-sm text-[var(--accent-blue)] font-medium mt-1">{e.role}</p>
            <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{e.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */
const PROJECTS = [
  {
    title: "Customer Complaint Analysis using NLP & Topic Modeling",
    desc: "Full-stack analytics platform that clusters and surfaces complaint themes from raw customer text using TF-IDF features and LDA topic models, with a React dashboard powered by a FastAPI backend on MongoDB.",
    tags: ["React.js", "FastAPI", "MongoDB", "NLTK", "LDA", "TF-IDF"],
    featured: true,
  },
  {
    title: "AI Football Player Performance Analysis",
    desc: "Computer vision pipeline using YOLO + OpenCV to track players and extract performance metrics from match footage.",
    tags: ["Python", "YOLO", "OpenCV"],
  },
  {
    title: "Smart Wardrobe — AI Outfit Suggestions",
    desc: "ML-driven outfit recommender with a React UI that suggests pairings based on user wardrobe and context.",
    tags: ["Python", "ML", "React.js"],
  },
  {
    title: "Certificate Automation System",
    desc: "RPA workflow that auto-generates and emails personalized certificates by syncing with Google Sheets.",
    tags: ["Python", "RPA", "Google Sheets API"],
  },
];

function Projects() {
  return (
    <section id="projects" className="mt-32">
      <SectionHead
        kicker="Selected work"
        title={<>Things I've <span className="italic gradient-text">made.</span></>}
      />
      <div className="grid md:grid-cols-2 gap-4">
        {PROJECTS.map((p) => (
          <article
            key={p.title}
            className={`reveal glass hover-lift rounded-2xl p-7 group ${p.featured ? "md:col-span-2" : ""}`}
          >
            {p.featured && (
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-purple)] mb-3 inline-block">
                Featured
              </span>
            )}
            <div className="flex justify-between items-start gap-4">
              <h3 className={`font-display ${p.featured ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                {p.title}
              </h3>
              <div className="size-10 rounded-full glass flex items-center justify-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#4f7cff] group-hover:to-[#b06aff] group-hover:text-white transition-all">
                <ArrowUpRight className="size-4" />
              </div>
            </div>
            <p className={`mt-3 text-foreground/65 leading-relaxed ${p.featured ? "text-base max-w-2xl" : "text-sm"}`}>
              {p.desc}
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-white/55 border border-white/70 text-foreground/75">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- CERTIFICATIONS + EDUCATION ---------------- */
const CERTS = [
  "NPTEL — Database Management System",
  "NPTEL — Python For Data Science",
  "NPTEL — Design Thinking: A Primer",
  "CISCO — Fundamentals of Networking",
  "CISCO — Introduction to Cybersecurity",
];

const EDU = [
  { school: "St. Joseph's Institute of Technology", deg: "B.E Computer Science & Engineering", time: "2022 – 2026", score: "CGPA 8.14" },
  { school: "New Bharath Matric Hr. Sec. School, Thiruvarur", deg: "Higher Secondary (12th)", time: "", score: "75.83%" },
  { school: "New Bharath Matric Hr. Sec. School, Thiruvarur", deg: "Secondary (10th)", time: "", score: "64.6%" },
];

function Certifications() {
  return (
    <section id="certifications" className="mt-32">
      <SectionHead
        kicker="Credentials"
        title={<>Always <span className="italic gradient-text">learning.</span></>}
      />
      <div className="reveal flex flex-wrap gap-2 mb-12">
        {CERTS.map((c) => (
          <span key={c} className="glass rounded-full px-4 py-2 text-sm hover-lift cursor-default">
            {c}
          </span>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {EDU.map((e) => (
          <div key={e.deg} className="reveal glass hover-lift rounded-2xl p-6">
            <div className="size-10 rounded-xl bg-gradient-to-br from-[#4f7cff]/15 to-[#b06aff]/15 flex items-center justify-center text-[var(--accent-blue)] mb-4">
              <GraduationCap className="size-5" />
            </div>
            <h3 className="font-display text-lg leading-snug">{e.school}</h3>
            <p className="text-sm text-foreground/60 mt-1">{e.deg}</p>
            <div className="mt-3 flex justify-between text-xs text-foreground/55">
              <span>{e.time}</span>
              <span className="font-medium text-[var(--accent-blue)]">{e.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
const LINKS = [
  { icon: <Mail className="size-5" />, label: "Email", value: "harijothivel845@gmail.com", href: "mailto:harijothivel845@gmail.com" },
  { icon: <Phone className="size-5" />, label: "Phone", value: "+91 96298 33847", href: "tel:+919629833847" },
  { icon: <Linkedin className="size-5" />, label: "LinkedIn", value: "linkedin.com/in/hari-j-1b11b525a", href: "https://linkedin.com/in/hari-j-1b11b525a" },
  { icon: <Github className="size-5" />, label: "GitHub", value: "github.com/Hari1805-ux", href: "https://github.com/Hari1805-ux" },
];

function Contact() {
  return (
    <section id="contact" className="mt-32">
      <SectionHead
        kicker="Get in touch"
        title={<>Let's build <span className="italic gradient-text">something.</span></>}
      />
      <div className="grid md:grid-cols-2 gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="reveal glass hover-lift rounded-2xl p-5 flex items-start gap-3 group"
            >
              <div className="size-11 rounded-xl bg-gradient-to-br from-[#4f7cff] to-[#b06aff] text-white flex items-center justify-center shadow-md shrink-0">
                {l.icon}
              </div>
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-wider text-foreground/55">{l.label}</div>
                <div className="text-sm font-medium truncate">{l.value}</div>
              </div>
              <ArrowUpRight className="size-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>

        <div className="reveal glass-strong hover-lift rounded-3xl p-8 flex flex-col justify-between min-h-[280px]">
          <div>
            <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs mb-5">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to Work
            </div>
            <h3 className="font-display text-3xl md:text-4xl leading-tight">
              Have a project in <span className="italic gradient-text">mind?</span>
            </h3>
            <p className="mt-3 text-sm text-foreground/65 max-w-sm">
              I'm currently open to full-time roles, freelance projects, and collaborations
              across full-stack and data science.
            </p>
          </div>
          <a
            href="mailto:harijothivel845@gmail.com"
            className="mt-6 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4f7cff] to-[#b06aff] text-white px-6 py-3.5 rounded-full font-medium shadow-lg shadow-[#4f7cff]/25 hover-lift self-start"
          >
            <Send className="size-4" /> Send Message
          </a>
        </div>
      </div>
    </section>
  );
}
