import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, HTMLMotionProps } from 'framer-motion';
import { X, Download, Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface LightboxProps {
  open: boolean;
  onClose: () => void;
}

export function Lightbox({ open, onClose }: LightboxProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cv-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="cv-panel"
            initial={{ opacity: 0, scale: 0.93, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 28 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed inset-4 md:inset-8 lg:inset-12 z-[201] flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-border bg-background"
            style={{ boxShadow: '0 8px 64px rgba(220,38,38,0.18), 0 2px 24px rgba(0,0,0,0.4)' }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-border bg-background/95 backdrop-blur-sm shrink-0">
              <span className="font-black text-sm text-foreground flex-1 truncate">
                Curriculum Vitae — Mostafa Samir
              </span>
              <a
                href="/attachments/cv.pdf"
                download="Mostafa-Samir-CV.pdf"
                className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </a>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-primary/10 transition-colors shrink-0"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable CV content */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-3xl mx-auto px-6 py-8 space-y-7">

                {/* Name + title */}
                <div className="text-center pb-5 border-b border-border">
                  <h1 className="text-3xl font-black text-foreground mb-1">Mostafa Samir</h1>
                  <p className="text-primary font-semibold text-base">Full Stack Developer — (.NET & Angular)</p>
                  <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-3 text-xs text-muted-foreground">
                    <a href="tel:+201067358073" className="flex items-center gap-1 hover:text-primary transition-colors"><Phone className="w-3 h-3" /> +201067358073</a>
                    <a href="https://www.google.com/maps/search/?api=1&query=Tanta,+Gharbia,+Egypt" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors"><MapPin className="w-3 h-3" /> Tanta, Gharbia — Egypt</a>
                    <a href="mailto:m.ssaid356@gmail.com" className="flex items-center gap-1 hover:text-primary transition-colors"><Mail className="w-3 h-3" /> m.ssaid356@gmail.com</a>
                    <a href="https://www.linkedin.com/in/mostafasamirsaid/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors"><Linkedin className="w-3 h-3" /> LinkedIn</a>
                    <a href="https://m-said-portfolio.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors"><Globe className="w-3 h-3" /> Portfolio</a>
                  </div>
                </div>

                {/* Summary */}
                <section>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Results-driven <strong className="text-foreground">Full Stack Developer</strong> with <strong className="text-foreground">4+ years of experience</strong> architecting and developing scalable, high-performance web applications. Expert in modern frontend frameworks (React, Next.js, Angular, TypeScript) and robust backend systems (C#, ASP.NET Core, Node.js). Proven track record of designing RESTful APIs, implementing clean architecture (DDD, Microservices), and deploying cloud-ready solutions. Demonstrated success in optimizing workflows, such as integrating Google Maps route optimization to reduce planning time by 40%, and delivering user-centric features that increased daily active engagement by up to 20%.
                  </p>
                </section>

                {/* Experience */}
                <section>
                  <SectionTitle>Professional Experience</SectionTitle>
                  <div className="space-y-6">
                    <Job
                      title="Full Stack Developer"
                      company="Community Cars | Erra Soft"
                      location="Egypt, Cairo"
                      period="November 2025 – January 2026"
                      bullets={[
                        "Engineered a scalable full-stack social platform for car enthusiasts, integrating posting, groups, reviews, and a service marketplace.",
                        "Developed modular, high-performance Angular components to create seamless user experiences across discussion threads and review systems.",
                        "Architected and deployed scalable ASP.NET Core APIs, ensuring data integrity and robust system performance during user growth.",
                        "Integrated the Google Maps API for dynamic route optimization, successfully reducing trip planning time by 40% for end-users.",
                      ]}
                    />
                    <Job
                      title="Full Stack Developer"
                      company="Vengo Roll (E-commerce) | WE3ds Company"
                      location="Tanta, Gharbia"
                      period="July 2024 – Present"
                      bullets={[
                        "Architected comprehensive vendor and product management modules, seamlessly supporting 500+ active vendors and a catalog of 10,000+ products.",
                        "Optimized backend API endpoints and complex database queries, achieving a 30% improvement in transaction processing speeds.",
                        "Built responsive, reusable frontend components utilizing modern web standards, directly driving a 20% increase in active user engagement.",
                      ]}
                    />
                  </div>
                </section>

                {/* Education */}
                <section>
                  <SectionTitle>Education</SectionTitle>
                  <Job
                    title="Bachelor of Science in Computer Science"
                    company="Higher Technology Institutes (HTI)"
                    location="Cairo, Egypt"
                    period="May 2021"
                    bullets={[
                      "Graduated with a focus on comprehensive software engineering paradigms and full-stack web development.",
                      "Relevant coursework: Software Engineering, Database Management Systems, Web Development, Advanced Algorithms & Data Structures.",
                    ]}
                  />
                </section>

                {/* Skills */}
                <section>
                  <SectionTitle>Core Competencies & Skills</SectionTitle>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { label: 'Backend', value: 'C#, ASP.NET Core, Node.js, Express.js, PHP, Laravel' },
                      { label: 'Frontend', value: 'React.js, Next.js, Angular, TypeScript, JavaScript (ES6+), Tailwind CSS' },
                      { label: 'Architecture & APIs', value: 'Microservices, DDD, Clean Architecture, RESTful APIs, GraphQL, JWT, SignalR' },
                      { label: 'Databases', value: 'Microsoft SQL Server, PostgreSQL, MySQL, MongoDB, Redis' },
                      { label: 'Cloud & DevOps', value: 'Docker, Azure, AWS, CI/CD Pipelines, GitHub Actions, IIS' },
                      { label: 'Tools & Testing', value: 'Git, GitHub, Jira, Postman, xUnit, Jest, React Testing Library' },
                    ].map(s => (
                      <div key={s.label} className="bg-secondary/40 rounded-xl px-4 py-2.5 text-xs border border-border/50 transition-colors hover:border-border">
                        <span className="font-bold text-primary">{s.label}:&nbsp;</span>
                        <span className="text-muted-foreground">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Certifications */}
                <section>
                  <SectionTitle>Certifications</SectionTitle>
                  <ul className="space-y-2 text-sm text-muted-foreground list-none pl-0">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✦</span>
                      <span><span className="text-foreground font-semibold">Full Stack Developer Certification</span> — Erra Soft (2026)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✦</span>
                      <span><span className="text-foreground font-semibold">Front-End Web Development with Angular</span> — M3aaraf (2022)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✦</span>
                      <span><span className="text-foreground font-semibold">UI & Frontend Development Certificate</span> — Senior Steps (2021)</span>
                    </li>
                  </ul>
                </section>

                {/* Languages */}
                <section>
                  <SectionTitle>Languages</SectionTitle>
                  <div className="flex gap-4 text-sm mt-3">
                    <span className="bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full border border-primary/20">Arabic (Native)</span>
                    <span className="bg-secondary text-foreground font-semibold px-4 py-1.5 rounded-full border border-border/50">English (Professional Working Proficiency)</span>
                  </div>
                </section>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <h2 className="text-sm font-black uppercase tracking-widest text-foreground">{children}</h2>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

function Job({ title, company, location, period, bullets }: {
  title: string; company: string; location: string; period: string; bullets: string[];
}) {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-1 mb-2">
        <div>
          <p className="font-bold text-foreground text-sm">{title}</p>
          <p className="text-primary text-xs font-semibold">{company}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{period}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end"><MapPin className="w-3 h-3" />{location}</p>
        </div>
      </div>
      <ul className="space-y-1.5">
        {bullets.map((b, i) => (
          <li key={i} className="text-xs text-muted-foreground flex gap-2">
            <span className="text-primary mt-0.5 shrink-0">▸</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
