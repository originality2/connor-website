import './App.css'

/* ──────────── NAV ──────────── */
function Nav() {
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <span className="nav-logo">C.HIGGINS<span className="blink neon-text-cyan">_</span></span>
        <ul className="nav-links">
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#education">EDUCATION</a></li>
          <li><a href="#projects">PROJECTS</a></li>
          <li><a href="#skills">SKILLS</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
      </div>
    </nav>
  )
}

/* ──────────── HERO ──────────── */
function Hero() {
  return (
    <section className="hero">
      <div className="hero-scanlines" />
      <div className="hero-tag">RESUME v2.0 — ONLINE</div>
      <h1 className="hero-name">CONNOR<br />HIGGINS</h1>
      <p className="hero-subtitle">// Psychology Graduate &amp; Tech Tinkerer</p>
      <p className="hero-location">📍 MELBOURNE, VICTORIA, AUSTRALIA</p>
      <div className="hero-cta">
        <a href="#contact" className="btn btn-primary">CONTACT ME</a>
        <a href="#projects" className="btn btn-secondary">VIEW PROJECTS</a>
      </div>
    </section>
  )
}

/* ──────────── ABOUT ──────────── */
function About() {
  return (
    <section className="about-section" id="about">
      <div className="retro-card">
        <div className="section-header">
          <h2>ABOUT_ME</h2>
          <div className="section-header-line" />
        </div>
        <div className="about-grid">
          <div className="about-bio">
            <p>
              G&apos;day! I&apos;m Connor — a Melbourne-based grad with a background in psychological
              studies and a genuine curiosity for technology. I love understanding what makes
              people tick, and I&apos;ve found that same curiosity translates surprisingly well into
              building software.
            </p>
            <p>
              Outside of formal study I&apos;ve been tinkering with web development, picking up
              skills in React, JavaScript, and front-end design. I believe the intersection of
              psychology and technology is where some of the most interesting work happens — from
              UX design to how people interact with digital systems.
            </p>
            <p>
              When I&apos;m not studying or coding I&apos;m exploring everything Melbourne has to
              offer — the coffee, the laneways, the AFL and the ever-changing weather.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-label">LOCATION</div>
              <div className="stat-value neon-text-cyan">Melbourne, VIC 🇦🇺</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">FOCUS</div>
              <div className="stat-value">Psychology + Tech</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">CURRENTLY</div>
              <div className="stat-value neon-text-green">Open to opportunities</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">INTERESTS</div>
              <div className="stat-value">UX · Mental Health Tech · Web Dev</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ──────────── EDUCATION ──────────── */
function Education() {
  const items = [
    {
      icon: '🎓',
      title: 'Bachelor of Psychological Studies',
      institution: 'University of Melbourne',
      years: '2021 – 2024',
      desc: 'Comprehensive study of human behaviour, cognitive processes, research methodology and statistics. Gained strong analytical and critical thinking skills applicable across a wide range of fields.',
    },
    {
      icon: '💻',
      title: 'Technology Electives',
      institution: 'University of Melbourne',
      years: '2022 – 2024',
      desc: 'Completed several technology-focused units alongside the psychology degree, covering introductory programming, human-computer interaction (HCI), and digital systems fundamentals.',
    },
    {
      icon: '🌐',
      title: 'Self-Directed Web Development',
      institution: 'Online Courses & Personal Projects',
      years: '2023 – Present',
      desc: 'Independently studied modern web development through online resources and hands-on building. Focused on React, JavaScript, HTML/CSS, and the broader front-end ecosystem.',
    },
  ]

  return (
    <section className="education-section" id="education">
      <div className="retro-card">
        <div className="section-header">
          <h2>EDUCATION</h2>
          <div className="section-header-line" />
        </div>
        {items.map((item) => (
          <div className="edu-item" key={item.title}>
            <div className="edu-icon">{item.icon}</div>
            <div className="edu-details">
              <div className="edu-title">{item.title}</div>
              <div className="edu-institution">{item.institution}</div>
              <div className="edu-years">{item.years}</div>
              <div className="edu-desc">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ──────────── PROJECTS ──────────── */
function Projects() {
  const projects = [
    {
      name: 'Psych Companion',
      status: 'complete',
      desc: 'A React-based web application designed to support mental wellness. Features mood tracking, simple cognitive reframing exercises, and a journaling module. Built as a personal project to marry psychology theory with practical coding skills.',
      tags: ['React', 'JavaScript', 'CSS', 'LocalStorage'],
    },
    {
      name: 'Research Stats Dashboard',
      status: 'complete',
      desc: 'A data visualisation tool built to help interpret psychological research data. Created while studying research methods — takes CSV output and renders interactive charts and summary statistics.',
      tags: ['JavaScript', 'HTML/CSS', 'Chart.js'],
    },
    {
      name: 'Melbourne Cafe Finder',
      status: 'wip',
      desc: 'A small hobby project — a curated, filterable directory of Melbourne cafes. Uses a static JSON data store and a clean React UI. Ongoing side project fuelled by love of good coffee.',
      tags: ['React', 'Vite', 'JSON', 'CSS'],
    },
    {
      name: 'Personal Portfolio (this site)',
      status: 'complete',
      desc: 'You\'re looking at it! A 90s-retro-inspired resume website built from scratch with React and Vite. Custom styling — no CSS frameworks, no templates.',
      tags: ['React', 'Vite', 'CSS'],
    },
  ]

  return (
    <section className="projects-section" id="projects">
      <div className="section-header">
        <h2>PROJECTS</h2>
        <div className="section-header-line" />
      </div>
      <div className="projects-grid">
        {projects.map((p) => (
          <div className="project-card" key={p.name}>
            <div className="project-header">
              <div className="project-name">{p.name}</div>
              <span className={`project-status status-${p.status}`}>
                {p.status === 'complete' ? 'COMPLETE' : 'WIP'}
              </span>
            </div>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ──────────── SKILLS ──────────── */
function Skills() {
  const categories = [
    {
      title: 'FRONT-END',
      skills: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Vite'],
    },
    {
      title: 'PSYCHOLOGY',
      skills: ['Research Methods', 'Data Analysis', 'Cognitive Psychology', 'Behavioural Theory', 'Statistics (SPSS)'],
    },
    {
      title: 'TOOLS',
      skills: ['Git & GitHub', 'VS Code', 'Figma (basic)', 'Chrome DevTools', 'npm'],
    },
    {
      title: 'SOFT SKILLS',
      skills: ['Critical Thinking', 'Written Communication', 'Empathy & Active Listening', 'Research & Analysis', 'Problem Solving'],
    },
  ]

  return (
    <section className="skills-section" id="skills">
      <div className="retro-card">
        <div className="section-header">
          <h2>SKILLS.EXE</h2>
          <div className="section-header-line" />
        </div>
        <div className="skills-grid">
          {categories.map((cat) => (
            <div className="skill-category" key={cat.title}>
              <div className="skill-category-title">{cat.title}</div>
              <ul className="skill-list">
                {cat.skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ──────────── CONTACT ──────────── */
function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="retro-card">
        <div className="contact-inner">
          <div className="section-header" style={{ justifyContent: 'center' }}>
            <h2>CONTACT</h2>
          </div>
          <p className="contact-msg">
            Want to chat? Drop me a line.<br />
            <span className="neon-text-green">Always open to new opportunities.</span>
          </p>
          <div className="contact-links">
            <a className="contact-link" href="mailto:connor@example.com">
              📧 EMAIL
            </a>
            <a className="contact-link" href="https://github.com/" target="_blank" rel="noreferrer">
              💾 GITHUB
            </a>
            <a className="contact-link" href="https://linkedin.com/" target="_blank" rel="noreferrer">
              🔗 LINKEDIN
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ──────────── FOOTER ──────────── */
function HitCounter() {
  const count = '004217'
  return (
    <div className="hit-counter" title="Visitors">
      {count.split('').map((d, i) => (
        <span className="hit-digit" key={i}>{d}</span>
      ))}
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-retro-bar" />
      <HitCounter />
      <div className="footer-badges">
        <span className="retro-badge" style={{ color: '#39ff14', borderColor: '#39ff14' }}>
          BEST VIEWED AT 800×600
        </span>
        <span className="retro-badge" style={{ color: '#00e5ff', borderColor: '#00e5ff' }}>
          NETSCAPE NAVIGATOR
        </span>
        <span className="retro-badge" style={{ color: '#ff1aff', borderColor: '#ff1aff' }}>
          ✦ MADE WITH REACT ✦
        </span>
      </div>
      <p className="footer-text" style={{ marginTop: '1rem' }}>
        © 2024 Connor Higgins · Melbourne, VIC · Built with React + Vite
      </p>
      <p className="footer-text">
        <span className="neon-text-cyan">«</span> Psychology meets Technology <span className="neon-text-cyan">»</span>
      </p>
    </footer>
  )
}

/* ──────────── APP ──────────── */
export default function App() {
  return (
    <>
      <Nav />
      <main id="root-inner">
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 16px' }}>
          <Hero />
          <hr className="retro-divider" />
          <About />
          <hr className="retro-divider" />
          <Education />
          <hr className="retro-divider" />
          <Projects />
          <hr className="retro-divider" />
          <Skills />
          <hr className="retro-divider" />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}
