import { useState, useEffect, useRef } from "react";

// ---------------------------------------------------------------------------
// Inlined styles — no separate App.css needed.
// Drop this file alone into any Vite/CRA project and it works standalone.
// ---------------------------------------------------------------------------
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Libre+Franklin:wght@300;400;500;600&display=swap');
:root{--bg:#111110;--bg-raised:#1a1a18;--bg-card:#222220;--border:#2e2e2c;--amber:#d4952a;--amber-dim:#9a6b1e;--text:#e8e4db;--text-muted:#8a857a;--text-dim:#555550;--serif:'DM Serif Display',Georgia,serif;--sans:'Libre Franklin',sans-serif;--max-w:900px}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:var(--sans);font-weight:300;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.fade-section{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}
.fade-section.visible{opacity:1;transform:translateY(0)}
.loading-screen{height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg)}
.loading-dot{width:10px;height:10px;border-radius:50%;background:var(--amber);animation:pulse 1.2s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:.2;transform:scale(.8)}50%{opacity:1;transform:scale(1.2)}}
.hero{position:relative;min-height:100vh;display:flex;flex-direction:column;justify-content:flex-end;padding:4rem 2rem 5rem;overflow:hidden;border-bottom:1px solid var(--border)}
.hero::before{content:'';position:absolute;top:-80px;right:-120px;width:500px;height:500px;background:radial-gradient(circle,rgba(212,149,42,.10) 0%,transparent 70%);pointer-events:none}
.hero-inner{position:relative;z-index:1;max-width:var(--max-w);margin:0 auto;width:100%;animation:heroReveal 1s ease both}
@keyframes heroReveal{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
.hero-eyebrow{font-size:.75rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--amber);margin-bottom:1.2rem}
.hero-name{font-family:var(--serif);font-size:clamp(3.5rem,10vw,7.5rem);line-height:.95;letter-spacing:-.02em;color:var(--text);margin-bottom:1.5rem}
.hero-divider{width:48px;height:2px;background:var(--amber);margin-bottom:1.5rem}
.hero-summary{max-width:560px;color:var(--text-muted);font-size:1rem;line-height:1.75;margin-bottom:2rem}
.hero-link{display:inline-flex;align-items:center;gap:.4rem;font-size:.85rem;font-weight:500;letter-spacing:.05em;color:var(--amber);text-decoration:none;border-bottom:1px solid var(--amber-dim);padding-bottom:2px;transition:color .2s,border-color .2s}
.hero-link:hover{color:#f0b84a;border-color:#f0b84a}
.hero-tag{position:absolute;bottom:2rem;right:2rem;z-index:1;writing-mode:vertical-rl;font-size:.7rem;letter-spacing:.15em;text-transform:uppercase;color:var(--text-dim);animation:heroReveal 1.4s ease .3s both}
.main-content{max-width:var(--max-w);margin:0 auto;padding:0 2rem}
.section-label{font-size:.7rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--amber);margin-bottom:2rem;padding-top:4.5rem;display:flex;align-items:center;gap:1rem}
.section-label::after{content:'';flex:1;height:1px;background:var(--border)}
.stats-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--border);border:1px solid var(--border);border-radius:4px;overflow:hidden;margin-bottom:1rem}
.stat-card{background:var(--bg-card);padding:2rem 1.75rem;display:flex;flex-direction:column;gap:.5rem;transition:background .2s;animation:statIn .5s ease both}
.stat-card:hover{background:var(--bg-raised)}
@keyframes statIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}
.stat-number{font-family:var(--serif);font-size:3rem;line-height:1;color:var(--amber);letter-spacing:-.02em}
.stat-desc{font-size:.82rem;color:var(--text-muted);line-height:1.4}
.timeline{display:flex;flex-direction:column;gap:1px;background:var(--border);border:1px solid var(--border);border-radius:4px;overflow:hidden;margin-bottom:1rem}
.job{background:var(--bg-card)}
.job-header{display:flex;justify-content:space-between;align-items:flex-start;padding:1.75rem 2rem;cursor:pointer;user-select:none;transition:background .2s}
.job-header:hover{background:var(--bg-raised)}
.job-meta{display:flex;flex-direction:column;gap:.25rem}
.job-title{font-family:var(--serif);font-size:1.35rem;color:var(--text)}
.job-company{font-size:.85rem;font-weight:500;color:var(--amber);letter-spacing:.04em}
.job-period{font-size:.78rem;color:var(--text-dim);letter-spacing:.05em}
.job-toggle{background:none;border:1px solid var(--border);color:var(--text-muted);width:28px;height:28px;border-radius:50%;cursor:pointer;flex-shrink:0;margin-top:4px;position:relative;transition:border-color .2s,transform .3s}
.job-toggle span,.job-toggle span::before{position:absolute;left:50%;top:50%;width:10px;height:1.5px;background:var(--text-muted);transform:translate(-50%,-50%);transition:transform .3s,opacity .3s}
.job-toggle span::before{content:'';transform:translate(-50%,-50%) rotate(90deg)}
.job-toggle.open span::before{transform:translate(-50%,-50%) rotate(0deg);opacity:0}
.job-toggle:hover{border-color:var(--amber)}
.job-body{max-height:0;overflow:hidden;transition:max-height .45s cubic-bezier(.4,0,.2,1)}
.job-body.open{max-height:1200px}
.job-columns{display:grid;grid-template-columns:1fr 1fr;gap:2rem;padding:0 2rem 1.5rem;border-top:1px solid var(--border)}
.job-col-heading{font-size:.7rem;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:var(--text-dim);margin:1.25rem 0 .75rem}
.job-list{list-style:none;display:flex;flex-direction:column;gap:.6rem}
.job-list li{font-size:.88rem;color:var(--text-muted);line-height:1.55;padding-left:1rem;position:relative}
.job-list li::before{content:'–';position:absolute;left:0;color:var(--text-dim)}
.job-list.accent li::before{content:'▸';color:var(--amber)}
.job-list.accent li{color:var(--text)}
.tech-tags{display:flex;flex-wrap:wrap;gap:.4rem;padding:1rem 2rem 1.75rem;border-top:1px solid var(--border)}
.tech-tag{font-size:.7rem;font-weight:500;letter-spacing:.06em;padding:.25rem .65rem;border:1px solid var(--border);border-radius:2px;color:var(--text-dim);background:var(--bg);transition:color .2s,border-color .2s}
.tech-tag:hover{color:var(--amber);border-color:var(--amber-dim)}
.skills-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:2rem 3rem;margin-bottom:1rem}
.skill-group-name{font-size:.68rem;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--text-dim);margin-bottom:.75rem}
.skill-pills{display:flex;flex-wrap:wrap;gap:.4rem}
.skill-pill{font-size:.8rem;padding:.3rem .75rem;background:var(--bg-card);border:1px solid var(--border);border-radius:2px;color:var(--text-muted);transition:background .2s,color .2s,border-color .2s;cursor:default}
.skill-pill:hover{background:var(--bg-raised);color:var(--text);border-color:var(--amber-dim)}
.edu-card{display:flex;flex-direction:column;gap:.4rem;padding:2rem;background:var(--bg-card);border:1px solid var(--border);border-radius:4px;margin-bottom:1rem}
.edu-school{font-family:var(--serif);font-size:1.5rem;color:var(--text)}
.edu-degree{font-size:.9rem;color:var(--text-muted)}
.edu-date{font-size:.78rem;color:var(--amber);letter-spacing:.05em}
.site-footer{margin-top:5rem;padding:2rem;border-top:1px solid var(--border);display:flex;flex-direction:column;align-items:center;gap:.5rem;text-align:center}
.site-footer p{font-size:.8rem;color:var(--text-dim);letter-spacing:.08em}
.site-footer a{font-size:.8rem;color:var(--amber);text-decoration:none}
.site-footer a:hover{text-decoration:underline}
@media(max-width:640px){
  .hero{padding:3rem 1.25rem 4rem}.hero-tag{display:none}
  .main-content{padding:0 1.25rem}
  .stats-grid{grid-template-columns:1fr}
  .job-columns{grid-template-columns:1fr;gap:0}
  .job-header{padding:1.25rem}.job-columns{padding:0 1.25rem 1.25rem}.tech-tags{padding:.75rem 1.25rem 1.25rem}
  .skills-grid{grid-template-columns:1fr;gap:1.5rem}
}
`;

// Inject styles once into document head
if (typeof document !== "undefined" && !document.getElementById("resume-styles")) {
  const style = document.createElement("style");
  style.id = "resume-styles";
  style.textContent = CSS;
  document.head.appendChild(style);
}

// ---------------------------------------------------------------------------
// Data fetching hook — calls the ASP.NET Core API
// Falls back to embedded data so the UI works standalone during development
// ---------------------------------------------------------------------------
function useResumeData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/resume")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => { setData(FALLBACK_DATA); setLoading(false); });
  }, []);

  return { data, loading };
}

// ---------------------------------------------------------------------------
// Intersection-observer hook for scroll-triggered reveals
// ---------------------------------------------------------------------------
function useFadeIn(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ---------------------------------------------------------------------------
// Section wrapper with fade-in
// ---------------------------------------------------------------------------
function Section({ children, className = "", delay = 0 }) {
  const [ref, visible] = useFadeIn();
  return (
    <section
      ref={ref}
      className={`fade-section ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
function Hero({ summary }) {
  return (
    <header className="hero">
      <div className="hero-noise" />
      <div className="hero-inner">
        <p className="hero-eyebrow">Senior Software Engineer · 20 Years</p>
        <h1 className="hero-name">Bradley<br />Seifert</h1>
        <div className="hero-divider" />
        <p className="hero-summary">{summary}</p>
        <a
          href="https://www.linkedin.com/in/bradleyseifert/"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-link"
        >
          LinkedIn Profile ↗
        </a>
      </div>
      <div className="hero-tag">
        <span>The engineer who keeps teams moving</span>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------------------
// Team Impact stat cards
// ---------------------------------------------------------------------------
function TeamImpact({ stats }) {
  return (
    <Section className="team-impact">
      <h2 className="section-label">Team Impact</h2>
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i} style={{ animationDelay: `${i * 80}ms` }}>
            <span className="stat-number">{s.value}</span>
            <span className="stat-desc">{s.label}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// Experience timeline
// ---------------------------------------------------------------------------
function ExperienceItem({ job, index }) {
  const [ref, visible] = useFadeIn(0.1);
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      ref={ref}
      className={`job fade-section ${visible ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="job-header" onClick={() => setOpen((o) => !o)}>
        <div className="job-meta">
          <span className="job-title">{job.title}</span>
          <span className="job-company">{job.company} · {job.location}</span>
          <span className="job-period">{job.period}</span>
        </div>
        <button className={`job-toggle ${open ? "open" : ""}`} aria-label="Toggle">
          <span />
        </button>
      </div>

      <div className={`job-body ${open ? "open" : ""}`}>
        <div className="job-columns">
          <div>
            <h4 className="job-col-heading">Team Contributions</h4>
            <ul className="job-list accent">
              {job.teamAccomplishments.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="job-col-heading">Daily Responsibilities</h4>
            <ul className="job-list">
              {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
        </div>
        <div className="tech-tags">
          {job.technologies.map((t) => (
            <span className="tech-tag" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Experience({ jobs }) {
  return (
    <Section className="experience">
      <h2 className="section-label">Experience</h2>
      <div className="timeline">
        {jobs.map((j, i) => <ExperienceItem job={j} index={i} key={i} />)}
      </div>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------
function Skills({ skillGroups }) {
  return (
    <Section className="skills">
      <h2 className="section-label">Engineering Skills</h2>
      <div className="skills-grid">
        {skillGroups.map((g, i) => (
          <div className="skill-group" key={i} style={{ animationDelay: `${i * 60}ms` }}>
            <h4 className="skill-group-name">{g.category}</h4>
            <div className="skill-pills">
              {g.items.map((item) => (
                <span className="skill-pill" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// Education
// ---------------------------------------------------------------------------
function Education({ education }) {
  return (
    <Section className="education">
      <h2 className="section-label">Education</h2>
      <div className="edu-card">
        <span className="edu-school">{education.school}</span>
        <span className="edu-degree">{education.degree}</span>
        <span className="edu-date">{education.graduated}</span>
      </div>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
function Footer() {
  return (
    <footer className="site-footer">
      <p>Bradley Seifert · Senior Software Engineer</p>
      <a href="https://www.linkedin.com/in/bradleyseifert/" target="_blank" rel="noopener noreferrer">
        linkedin.com/in/bradleyseifert
      </a>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Root App
// ---------------------------------------------------------------------------
export default function App() {
  const { data, loading } = useResumeData();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-dot" />
      </div>
    );
  }

  return (
    <div className="app">
      <Hero summary={data.summary} />
      <main className="main-content">
        <TeamImpact stats={data.teamStats} />
        <Experience jobs={data.jobs} />
        <Skills skillGroups={data.skillGroups} />
        <Education education={data.education} />
      </main>
      <Footer />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fallback data (used when API is unreachable)
// ---------------------------------------------------------------------------
const FALLBACK_DATA = {
  summary:
    "Senior Software Engineer with 20 years of experience on enterprise software teams, focused on long-term, pragmatic solutions in .NET ecosystems. Experienced across the stack in agile environments, with a track record of understanding and streamlining business processes, stabilizing legacy systems, integrating new data sources, and improving team practices.",
  teamStats: [
    { value: "20", label: "Years on established enterprise teams" },
    { value: "~30", label: "Engineers in cross-team meetings facilitated weekly" },
    { value: "2", label: "Major companies served across 20 years" },
    { value: "∞", label: "Gaps filled to keep teams stable and moving" },
  ],
  jobs: [
    {
      title: ".NET Senior Software Engineer",
      company: "Optum",
      location: "Minnetonka, MN",
      period: "March 2016 – January 2026",
      teamAccomplishments: [
        "Assumed facilitation of weekly cross-team meetings (~30 engineers) to surface risks, coordinate dependencies, and track systemic health",
        "Developed a data-processing API with extensive mocked unit tests to unblock and stabilize a Scrum team under schedule pressure",
        "Recognized by peers for improving clarity in complex projects, leading to smoother delivery and less misalignment",
        "Designed and implemented a proof-of-concept ETL engine that became a platform for future data feed integrations",
        "Set up an MKDocs documentation microsite backed by Markdown in GitHub to improve team knowledge transfer",
      ],
      responsibilities: [
        "Led knowledge transfer on business processes and system behavior for other engineers",
        "Provided ad-hoc business support including code analysis, debugging, data queries, and documentation",
        "Coordinated with neighboring teams on design, timelines, and expectations as a liaison for shared projects",
        "Supported work intake, prioritization, and solution shaping for Scrum teams; reviewed pull requests for quality and alignment",
        "Extended and refactored existing codebases from small enhancements to substantial new features",
      ],
      technologies: ["C#", "SQL Server", "ASP.NET", "React", "GitHub", "GitHub Copilot", "SSIS", "JSON", "XML", "Postman", "TFS"],
    },
    {
      title: "Senior Software Engineer",
      company: "Thomson Reuters",
      location: "Eagan, MN",
      period: "June 2006 – March 2016",
      teamAccomplishments: [
        "Identified and implemented a fix for a complex year-end process that prevented major revenue loss — recognized by the company CTO",
        "Built a stand-alone web application ahead of formal requirements to enable rapid completion once details were finalized",
        "Implemented a new compensation workflow in accounting software despite an initial belief the platform couldn't support it",
        "Learned and applied multiple new technologies to better support accounting and other business teams",
      ],
      responsibilities: [
        "Supported several business teams across applications, managing requirements and delivering self-directed work",
        "Regularly met with business stakeholders to refine backlogs and align technical solutions with financial goals",
        "Collaborated with developers to resolve frequent version management conflicts",
        "Provided 24/7 on-call support across multiple applications, including incident response and follow-up fixes",
      ],
      technologies: ["C#", "SAP ABAP", "PL/SQL", "Informatica", "IIS", "TFS"],
    },
  ],
  skillGroups: [
    { category: "Languages", items: ["C#", "SAP ABAP", "PL/SQL", "T-SQL"] },
    { category: "Frameworks & Platforms", items: [".NET", "ASP.NET", "React", "IIS", "SSIS", "Informatica"] },
    { category: "Data & Integration", items: ["SQL Server", "JSON", "XML", "ETL", "Business Objects"] },
    { category: "Tools", items: ["GitHub", "GitHub Copilot", "TFS", "Postman", "MKDocs", "Pandoc"] },
    { category: "Practices", items: ["Agile/Scrum", "Code Review", "Production Support", "Knowledge Transfer", "Cross-team Coordination", "Backlog Refinement"] },
  ],
  education: {
    school: "North Dakota State University",
    degree: "Bachelor of Science in Computer Science",
    graduated: "Graduated May 2006",
  },
};
