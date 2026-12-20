import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Moon, Phone, Play, Sun } from "lucide-react";
import { ACHIEVEMENTS, LINKS, PROJECTS, PROOF, SKILLS, type Project } from "./data";

type Theme = "dark" | "light";
const box = "rounded-lg border border-line bg-card";
const pill = "font-mono text-xs rounded border border-line px-2 py-1 text-mut";
const btn = "inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-medium hover:border-acc transition-colors";

function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (!msg) return;
    const id = window.setTimeout(() => setMsg(null), 1600);
    return () => window.clearTimeout(id);
  }, [msg]);
  const copy = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setMsg(`${label} copied!`);
    } catch {
      setMsg(`Copy failed. Select the ${label.toLowerCase()} manually.`);
    }
  }, []);
  return { msg, copy };
}

function Flow({ project }: { project: Project }) {
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    if (active >= project.flow.length - 1) {
      const id = window.setTimeout(() => setRunning(false), 900);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => setActive((a) => a + 1), 650);
    return () => window.clearTimeout(id);
  }, [running, active, project.flow.length]);
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-xs text-mut">system flow</span>
        <button className="font-mono text-xs inline-flex items-center gap-1 text-acc" onClick={() => { setActive(0); setRunning(true); }}>
          <Play size={12} aria-hidden /> trace request
        </button>
      </div>
      <ol className="flex flex-col md:flex-row md:items-stretch gap-2">
        {project.flow.map((n, i) => (
          <li key={n.t} className="flex md:flex-1 items-stretch gap-2 min-w-0">
            <motion.div
              animate={{ borderColor: i === active ? "#10B981" : "var(--line)" }}
              transition={{ duration: 0.25 }}
              className="flex-1 rounded-md border bg-bg px-3 py-2 min-w-0"
            >
              <div className="text-sm font-medium leading-snug">{n.t}</div>
              {n.s && <div className="font-mono text-[11px] text-mut mt-0.5">{n.s}</div>}
            </motion.div>
            {i < project.flow.length - 1 && <span aria-hidden className="self-center text-mut font-mono text-xs md:rotate-0 rotate-90">→</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectCard({ p, first }: { p: Project; first: boolean }) {
  return (
    <article className={`${box} p-6 md:p-8`}>
      <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
      <p className="mt-2 text-mut max-w-[68ch]">{p.tag}</p>
      <div id={first ? "architecture" : undefined} className="mt-6"><Flow project={p} /></div>
      <ul className="mt-6 space-y-3 max-w-[78ch]">
        {p.bullets.map((b) => (
          <li key={b} className="text-sm leading-relaxed text-fg/90 pl-4 relative before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:rounded-full before:bg-acc">{b}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className={pill}>{s}</span>)}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className={btn} href={p.repo ?? LINKS.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden /> GitHub Repo</a>
        {p.demo && <a className={btn} href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden /> Live Demo</a>}
      </div>
    </article>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"));
  const { msg, copy } = useToast();
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch { /* storage unavailable */ }
  }, [theme]);

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
        <nav aria-label="Primary" className="mx-auto max-w-[1120px] px-5 h-14 flex items-center gap-4">
          <a href="#top" className="font-mono font-medium">HM_</a>
          <span className="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-mut">
            <span className="h-2 w-2 rounded-full bg-acc pulse-dot" aria-hidden /> Open to AI / Backend / Data Internships
          </span>
          <div className="ml-auto flex items-center gap-4 text-sm text-mut">
            {["Projects", "Architecture", "Skills", "Achievements", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hidden lg:inline hover:text-fg">{l}</a>
            ))}
            <a href={LINKS.resume} className={`${btn} text-fg`} download>Resume (PDF)</a>
            <a href={LINKS.github} aria-label="GitHub" className="hover:text-fg" target="_blank" rel="noreferrer"><Github size={18} /></a>
            <button aria-label="Toggle light or dark theme" className="hover:text-fg" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-[1120px] px-5">
        <section className="pt-20 pb-12 md:pt-28">
          <p className="font-mono text-xs text-acc">IIT Madras · B.S. Data Science &amp; Applications (CGPA: 9.0 / 10.0)</p>
          <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] max-w-[22ch] md:max-w-[26ch]">
            Building production AI retrieval engines, idempotent data warehouses, and low-latency Python APIs.
          </h1>
          <p className="mt-6 text-mut text-lg max-w-[68ch] leading-relaxed">
            Data Science &amp; Backend Engineering undergraduate at IIT Madras (International Rank 13, Mathematics Olympiad). I engineer grounded Hybrid RAG systems, dbt-tested PostgreSQL pipelines, and containerized FastAPI microservices that ship cleanly to production.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center rounded-md bg-fg text-bg px-4 py-2.5 text-sm font-semibold">Explore Production Systems</a>
            <button className={btn} onClick={() => copy(LINKS.email, "Email")}><Copy size={16} aria-hidden /> Copy Email</button>
            <a aria-label="GitHub" className={btn} href={LINKS.github} target="_blank" rel="noreferrer"><Github size={16} /></a>
            <a aria-label="LinkedIn" className={btn} href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /></a>
            <a className={btn} href={LINKS.resume} download><Download size={16} aria-hidden /> Download Resume</a>
          </div>
        </section>

        <section aria-label="Key metrics" className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {PROOF.map((m, i) => (
            <div key={m.l} className={`${box} p-5 ${i === 0 ? "md:col-span-2" : ""}`}>
              <div className="font-mono text-2xl md:text-3xl text-acc">{m.v}</div>
              <div className="mt-1 text-sm text-mut">{m.l}</div>
            </div>
          ))}
        </section>

        <section id="projects" className="pt-24">
          <h2 className="text-3xl font-semibold tracking-tight">Featured engineering projects</h2>
          <div className="mt-8 space-y-6">
            {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} first={i === 0} />)}
          </div>
        </section>

        <section id="skills" className="pt-24">
          <h2 className="text-3xl font-semibold tracking-tight">Technical stack</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-3">
            {SKILLS.map((s) => (
              <div key={s.h} className={`${box} p-6`}>
                <h3 className="font-semibold">{s.h}</h3>
                <div className="mt-4 flex flex-wrap gap-2">{s.i.map((t) => <span key={t} className={pill}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="achievements" className="pt-24">
          <h2 className="text-3xl font-semibold tracking-tight">Education, olympiads &amp; leadership</h2>
          <div className="mt-8 grid md:grid-cols-5 gap-3">
            <div className={`${box} p-6 md:col-span-2`}>
              <h3 className="font-semibold">Indian Institute of Technology Madras</h3>
              <p className="mt-1 text-sm text-mut">B.S. in Data Science and Applications</p>
              <p className="font-mono text-xs text-mut mt-1">Jan 2026 – Present</p>
              <p className="mt-4 font-mono text-acc">CGPA 9.0 / 10.0</p>
              <p className="mt-4 text-sm text-mut leading-relaxed">Data Structures &amp; Algorithms, Programming in Python, Database Management Systems (SQL), Linear Algebra, Computational Thinking.</p>
            </div>
            <div className="md:col-span-3 grid gap-3">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.h} className={`${box} p-6`}>
                  <h3 className="font-semibold">{a.h}</h3>
                  <p className="mt-2 text-sm text-mut leading-relaxed">{a.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="mt-24 border-t border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-20">
          <h2 className="text-4xl font-semibold tracking-tight">Let’s build something reliable.</h2>
          <p className="mt-4 text-mut max-w-[62ch]">Available immediately for AI/ML, Python Backend, and Data Engineering internships or contract roles (Remote or Relocation).</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className={btn} onClick={() => copy(LINKS.email, "Email")}><Mail size={16} aria-hidden /> {LINKS.email}</button>
            <button className={btn} onClick={() => copy(LINKS.phone, "Phone")}><Phone size={16} aria-hidden /> {LINKS.phone}</button>
            <button className={btn} onClick={() => copy(LINKS.location, "Location")}><MapPin size={16} aria-hidden /> {LINKS.location}</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <a className={btn} href={LINKS.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden /> github.com/userharshit56</a>
            <a className={btn} href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden /> linkedin.com/in/harshit-mishra-7709a0349</a>
            <a className={btn} href={LINKS.resume} download><Download size={16} aria-hidden /> Download Resume PDF</a>
          </div>
        </div>
      </footer>

      <div aria-live="polite" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <AnimatePresence>
          {msg && (
            <motion.div key={msg} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="flex items-center gap-2 rounded-md border border-line bg-card px-4 py-2 text-sm shadow-lg">
              <Check size={14} className="text-acc" aria-hidden /> {msg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
