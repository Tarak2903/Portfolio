import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  Globe,
  GraduationCap,
  Home,
  Mail,
  Server,
  Database,
  Braces,
  Terminal,
  Cloud,
  Cpu,
  GitBranch,
  Shield,
  Layers3,
  Package,
  Container,
  Trophy,
  UserRound,
} from "lucide-react";
import Section from "./components/Section";
import { about, codingProfiles, personalInfo, projects, skills, timeline } from "./data/portfolioData";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "projects", label: "Projects", icon: BriefcaseBusiness },
  { id: "timeline", label: "Timeline", icon: Trophy },
  { id: "contact", label: "Contact", icon: Mail },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const skillIcons = {
  React: Layers3,
  JavaScript: Braces,
  HTML5: Braces,
  CSS3: Braces,
  "Tailwind CSS": Layers3,

  Java: Cpu,
  "C++": Cpu,

  "Spring Boot": Server,
  "Spring Security": Shield,
  "Spring Data JPA": Database,
  "REST APIs": Package,
  "Spring AI": Cpu,

  MySQL: Database,

  Git: GitBranch,
  GitHub: Globe,
  Maven: Terminal,
  Swagger: Braces,
  Postman: Terminal,
  Docker: Container,

  "Elastic Beanstalk Basics": Cloud,
  "API Documentation": Package,
};

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 });
  const allStacks = useMemo(
    () => ["All", ...new Set(projects.flatMap((project) => project.stack))],
    []
  );
  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.stack.includes(activeFilter));

  useEffect(() => {
    const onMove = (event) => setCursor({ x: event.clientX, y: event.clientY });
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (event.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div>
      <div className="min-h-screen bg-slate-950 text-slate-200">
        <motion.div
          className="pointer-events-none fixed z-50 h-24 w-24 rounded-full bg-sky-400/10 blur-2xl"
          animate={{ x: cursor.x - 48, y: cursor.y - 48 }}
          transition={{ type: "spring", stiffness: 220, damping: 25, mass: 0.3 }}
        />
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute left-1/2 top-[-15%] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-sky-500/25 blur-3xl" />
          <div className="absolute bottom-[-12%] right-[5%] h-[22rem] w-[22rem] rounded-full bg-indigo-500/20 blur-3xl" />
        </div>

        <div className="fixed top-0 z-50 h-1 w-full bg-white/5">
          <motion.div className="h-full bg-gradient-to-r from-sky-400 to-indigo-400" style={{ scaleX, transformOrigin: "left" }} />
        </div>

        <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <a href="#home" className="text-sm font-semibold tracking-[0.2em] text-sky-300">
              TK
            </a>
            <div className="hidden items-center gap-1 md:flex">
              {navItems.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
            <button
              className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs hover:bg-white/20"
              onClick={() => setPaletteOpen(true)}
            >
              Quick Nav
            </button>
          </nav>
        </header>

        <main>
          <section
            id="home"
            className="mx-auto grid min-h-[70vh] items-center gap-8 px-4 py-16 sm:min-h-[88vh] sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8"
          >
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6 }}
            >
              <p className="mb-3 text-sm uppercase tracking-[0.25em] text-sky-300">Software Engineering Portfolio</p>
              <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
                {personalInfo.name}
              </h1>
              <p className="mt-3 text-xl text-slate-300">{personalInfo.role}</p>
              <p className="mt-5 max-w-xl text-slate-300/90">{personalInfo.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="rounded-xl bg-gradient-to-r from-sky-400 to-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950">
                  Contact Me
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}Resume.pdf`}
                  download="Tarak_Khurana_Resume.pdf"
                  className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold hover:bg-white/20"
                >
                  Download Resume
                </a>
              </div>
              <div className="mt-7 flex items-center gap-4">
                <a
                  href={personalInfo.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
                >
                  <Globe size={16} className="text-sky-300" />
                  GitHub
                </a>
                <a
                  href={personalInfo.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
                >
                  <UserRound size={16} className="text-sky-300" />
                  LinkedIn
                </a>
                <a
                  href={personalInfo.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
                >
                  <Code2 size={16} className="text-sky-300" />
                  LeetCode
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
                >
                  <Mail size={16} className="text-sky-300" />
                  Email
                </a>
              </div>
            </motion.div>
          </section>

          <Section id="about" title="About Me" subtitle="Background">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-2"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">{about.text}</div>
              <div className="space-y-3">
                {about.strengths.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </Section>

          <Section id="skills" title="Skills & Expertise" subtitle="Technical Stack">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Object.entries(skills).map(([category, items], index) => (
                <motion.div
                  key={category}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <h3 className="mb-4 text-lg font-semibold text-white">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-lg border border-sky-300/30 bg-sky-400/10 px-3 py-1 text-xs"
                      >
                        {(() => {
                          const Icon = skillIcons[skill];
                          return Icon ? <Icon size={14} className="text-sky-300" /> : null;
                        })()}
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          <Section id="projects" title="Featured Projects" subtitle="Production Mindset">
            <div className="mb-6 flex flex-wrap gap-2">
              {allStacks.map((stack) => (
                <button
                  key={stack}
                  onClick={() => setActiveFilter(stack)}
                  className={`rounded-lg px-3 py-1 text-sm ${
                    activeFilter === stack
                      ? "bg-sky-400 text-slate-950"
                      : "border border-white/15 bg-white/5"
                  }`}
                >
                  {stack}
                </button>
              ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    layout
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.35 }}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-sky-300/40"
                  >
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{project.period}</p>
                    <p className="mt-3 text-slate-300">{project.description}</p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-300">
                      {project.features.map((feature) => <li key={feature}>- {feature}</li>)}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="rounded-md border border-indigo-300/25 bg-indigo-400/10 px-2 py-1 text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex gap-3 text-sm">
                      <a href={project.github} target="_blank" rel="noreferrer" className="rounded-lg bg-white/10 px-3 py-2">
                        GitHub
                      </a>
                      <a href={project.demo || "#"} className="rounded-lg border border-white/20 px-3 py-2">
                        Live Demo
                      </a>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </Section>

          <Section id="timeline" title="Experience & Education" subtitle="Journey">
            <div className="relative border-l border-white/15 pl-6 sm:pl-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={`${item.title}-${i}`}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative mb-8 rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <span className="absolute -left-[6px] top-5 h-3 w-3 rounded-full bg-sky-300 sm:-left-[41px]" />
                  <p className="text-xs uppercase tracking-[0.2em] text-sky-300">{item.type}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.org} | {item.period}</p>
                  {item.bullets?.length ? (
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="leading-relaxed">
                          <span className="mr-2 text-sky-300">•</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-slate-300">{item.detail}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </Section>

          <Section id="profiles" title="Achievements & Coding Profiles" subtitle="Proof of Execution">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {codingProfiles.map((profile, idx) => (
                <motion.div
                  key={profile.label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-sm text-slate-400">{profile.label}</p>
                  <p className="mt-2 text-3xl font-bold text-sky-300">{profile.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{profile.sub}</p>
                </motion.div>
              ))}
            </div>
          </Section>

          <Section id="contact" title="Let's Build Something Great" subtitle="Contact">
            <div className="grid gap-6">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-slate-300">
                  Looking for an engineer who can deliver reliable full-stack products with strong fundamentals and product ownership.
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <p>Email: <a href={`mailto:${personalInfo.email}`} className="text-sky-300">{personalInfo.email}</a></p>
                  <p>
                    Phone:{" "}
                    <a href="tel:+919499205868" className="text-sky-300">
                      +91 9499205868
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </Section>
        </main>

        <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} {personalInfo.name}. Designed for premium engineering roles.
        </footer>

        <AnimatePresence>
          {paletteOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] grid place-items-start bg-black/60 px-4 pt-24 backdrop-blur-sm"
              onClick={() => setPaletteOpen(false)}
            >
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                className="mx-auto w-full max-w-xl rounded-2xl border border-white/10 bg-slate-900/95 p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-slate-400">Quick Navigation</p>
                <div className="space-y-2">
                  {[...navItems, { id: "profiles", label: "Profiles", icon: Trophy }].map(({ id, label, icon: Icon }) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm hover:border-sky-300/40"
                      onClick={() => setPaletteOpen(false)}
                    >
                      <span>{label}</span>
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
