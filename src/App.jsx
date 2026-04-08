import { useEffect } from "react";
import {
  profile,
  resume,
  navLinks,
  heroBadges,
  highlights,
  summaryBullets,
  competencies,
  skillMatrix,
  techStack,
  projects,
  experience,
  education,
  certifications,
  contactLinks,
} from "./data";
import { useState } from "react";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const header = document.querySelector(".site-header");
    const onScroll = () => {
      if (window.scrollY > 24) {
        header?.classList.add("scrolled");
      } else {
        header?.classList.remove("scrolled");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll);

    const animateCount = (el) => {
      const target = Number(el.dataset.count || 0);
      const suffix = el.dataset.suffix || "";
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    const fillSkill = (card) => {
      const level = card.dataset.level || 0;
      const fill = card.querySelector(".fill");
      if (fill) {
        fill.style.width = `${level}%`;
      }
    };

    const revealItems = document.querySelectorAll(".reveal");

    if (reducedMotion) {
      revealItems.forEach((item) => item.classList.add("in-view"));
      document.querySelectorAll(".stat-value").forEach((el) => {
        const suffix = el.dataset.suffix || "";
        el.textContent = `${el.dataset.count || "0"}${suffix}`;
      });
      document.querySelectorAll(".skill-card").forEach(fillSkill);
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");

          if (entry.target.classList.contains("stat-card")) {
            const count = entry.target.querySelector(".stat-value");
            if (count && !count.dataset.animated) {
              count.dataset.animated = "true";
              animateCount(count);
            }
          }

          if (entry.target.classList.contains("skill-card")) {
            fillSkill(entry.target);
          }

          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onResize = () => {
      if (window.innerWidth > 860) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className={`app${menuOpen ? " menu-open" : ""}`}>
      <header className={`site-header${menuOpen ? " menu-open" : ""}`}>
        {menuOpen && (
          <button
            type="button"
            className="menu-overlay"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <div className="container header-content">
          <a className="logo" href="#top" onClick={() => setMenuOpen(false)}>
            {profile.name}
            <span>.</span>
          </a>
          <button
            className={`menu-toggle${menuOpen ? " open" : ""}`}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav className={`nav${menuOpen ? " open" : ""}`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              className="nav-contact"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Let's Connect
            </a>
          </nav>
          <a className="cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let's Connect
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-content reveal">
              <p className="eyebrow">Hi, I am Ishank Sharma</p>
              <h1>
                I build <span>practical web applications</span> using Python,
                Java, and modern frontend development.
              </h1>
              <p className="lead">{profile.summary}</p>
              <div className="hero-actions">
                <a className="btn hero-action-btn" href="#projects">
                  View Projects
                </a>
                <a
                  className="btn hero-action-btn"
                  href={resume.file}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Resume
                </a>
                <a className="btn hero-action-btn" href="#contact">
                  Contact Me
                </a>
              </div>
              <div className="badge-row">
                {heroBadges.map((badge) => (
                  <span className="badge" key={badge}>
                    {badge}
                  </span>
                ))}
              </div>
              <div className="hero-info">
                <div>
                  <span className="label">Location</span>
                  <p>{profile.location}</p>
                </div>
                <div>
                  <span className="label">Email</span>
                  <p>{profile.email}</p>
                </div>
              </div>
            </div>
            <div className="hero-card reveal">
              <div className="card-top">
                <span className="status">{profile.availability}</span>
              </div>
              <h3>{profile.name}</h3>
              <p className="role">{profile.role}</p>
              <div className="card-grid">
                <div>
                  <span className="label">Focus</span>
                  <p>Web Apps, APIs, Problem Solving</p>
                </div>
                <div>
                  <span className="label">Tooling</span>
                  <p>React, Flask, Git, VS Code</p>
                </div>
                <div>
                  <span className="label">Delivery</span>
                  <p>Clean Code, Fast Iteration</p>
                </div>
                <div>
                  <span className="label">Availability</span>
                  <p>Full-time / Internship</p>
                </div>
              </div>
              <div className="card-footer">
                <span>Open to impactful software engineering roles</span>
              </div>
            </div>
          </div>
          <div className="hero-glow" aria-hidden="true"></div>
        </section>

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="section-heading reveal">
              <h2>Software Engineering Summary</h2>
              <p>
                I enjoy designing and building practical software solutions
                across frontend, backend, and problem-solving workflows. From
                idea to final deployment, I focus on reliable delivery and
                continuous improvement.
              </p>
              <ul className="summary-list">
                {summaryBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="stats-grid">
              {highlights.map((item) => (
                <div className="stat-card reveal" key={item.label}>
                  <span
                    className="stat-value"
                    data-count={item.value}
                    data-suffix={item.suffix}
                  >
                    0
                  </span>
                  <span className="stat-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="container competency-grid">
            {competencies.map((item) => (
              <div className="competency-card reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section stack" id="stack">
          <div className="container stack-grid">
            <div className="stack-left">
              <div className="section-heading reveal">
                <h2>Core Skills</h2>
                <p>
                  Practical software engineering strengths across web
                  development, Python, Java, and ML foundations.
                </p>
              </div>
              <div className="skill-grid">
                {skillMatrix.map((skill) => (
                  <div
                    key={skill.label}
                    className="skill-card reveal"
                    data-level={skill.level}
                  >
                    <div className="skill-header">
                      <span>{skill.label}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <span className="fill" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="stack-right">
              <div className="section-heading reveal">
                <h2>Tech Stack</h2>
                <p>
                  Languages, frameworks, and tools I use to build complete
                  solutions.
                </p>
              </div>
              <div className="stack-groups">
                {techStack.map((group) => (
                  <div className="stack-card reveal" key={group.group}>
                    <h3>{group.group}</h3>
                    <div className="stack-items">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="container">
            <div className="section-heading reveal">
              <h2>Project Highlights</h2>
              <p>
                Selected projects that show end-to-end problem solving and
                software implementation skills.
              </p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card reveal" key={project.title}>
                  <div className="project-top">
                    <span className="pill">{project.industry}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <ul>
                    {project.impact.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    <p className="project-link-hint">
                      {project.liveUrl
                        ? "Click below to open the live project."
                        : "Add your project link in data.js (projects > liveUrl)."}
                    </p>
                    <a
                      className={`project-link-btn${
                        project.liveUrl ? "" : " disabled"
                      }`}
                      href={project.liveUrl || "#"}
                      target={project.liveUrl ? "_blank" : undefined}
                      rel={project.liveUrl ? "noreferrer" : undefined}
                      aria-disabled={!project.liveUrl}
                      onClick={(event) => {
                        if (!project.liveUrl) {
                          event.preventDefault();
                        }
                      }}
                    >
                      <span className="project-link-label">
                        {project.liveUrl ? "Open Project" : "Link Coming Soon"}
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="container">
            <div className="section-heading reveal">
              <h2>Experience</h2>
              <p>
                Hands-on development experience through academic and personal
                software projects.
              </p>
            </div>
            <div className="timeline">
              {experience.map((item) => (
                <div className="timeline-card reveal" key={item.role}>
                  <div className="timeline-header">
                    <div>
                      <h3>{item.role}</h3>
                      <span>{item.company}</span>
                    </div>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <p>{item.summary}</p>
                  <ul>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section education" id="education">
          <div className="container education-grid">
            <div className="section-heading reveal">
              <h2>Education</h2>
              <p>Academic background and continuous learning.</p>
              <div className="education-cards">
                {education.map((item) => (
                  <div className="education-card reveal" key={item.title}>
                    <h3>{item.title}</h3>
                    <span>{item.institute}</span>
                    <p>{item.period}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="section-heading reveal">
              <h2>Certifications</h2>
              <p>Highlight credentials that strengthen your profile.</p>
              <div className="certifications">
                {certifications.map((item) => (
                  <div className="cert-card reveal" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container contact-grid">
            <div className="section-heading reveal">
              <h2>Contact</h2>
              <p>
                Available for interviews, assessments, and collaborative
                software development opportunities.
              </p>
              <div className="contact-list">
                {contactLinks.map((item) => (
                  <div className="contact-item" key={item.label}>
                    <span className="label">{item.label}</span>
                    <a
                      className="contact-link"
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                    >
                      {item.value}
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <form
              className="contact-form reveal"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="field">
                <label>Name</label>
                <input type="text" placeholder="Your name" />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" placeholder="you@email.com" />
              </div>
              <div className="field">
                <label>Message</label>
                <textarea rows="4" placeholder="Share the role details" />
              </div>
              <button className="btn primary" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <a className="logo" href="#top">
              {profile.name}
              <span>.</span>
            </a>
            <p>Software engineer portfolio focused on real-world delivery.</p>
          </div>
          <div className="footer-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright 2026 {profile.name}. All rights reserved.</span>
          <span>Built with React, Vite, and clean UI engineering practices.</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
