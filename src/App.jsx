import { useEffect, useState } from "react";
import portrait from "./Images/zohaib's picture.png";
import cvFile from "./assets/cv.pdf";
import {
  archiveProjects,
  credentials,
  experience,
  featuredProjects,
  profile,
  skills,
} from "./data/portfolio";
import "./App.css";

const ExternalIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16">
    <path d="M7 5h8v8M15 5 6 14" fill="none" stroke="currentColor" strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1.5" />
  </svg>
);

function renderArchiveProject(project) {
  return (
    <article className={`archive-project${project.image ? "" : " archive-project--type"}`} key={project.id}>
      {project.image ? (
        <figure className="project-image">
          <img src={project.image} alt="" loading="lazy" />
        </figure>
      ) : (
        <div className="project-typeplate" aria-hidden="true"><span>{project.name}</span></div>
      )}
      <div className="archive-project__head">
        <h3>{project.name}</h3>
        <p>{project.type}</p>
      </div>
      <p className="archive-project__stack">{project.stack.join(", ")}</p>
      <details>
        <summary>Project notes</summary>
        <p>{project.description}</p>
      </details>
      <div className="project-links">
        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live site <ExternalIcon /></a>}
        {project.code && <a href={project.code} target="_blank" rel="noreferrer">Source <ExternalIcon /></a>}
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js");
    document.body.classList.toggle("menu-open", menuOpen);
    return () => {
      document.documentElement.classList.remove("js");
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Muhammad Zohaib, home">
            Muhammad Zohaib
          </a>

          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          <nav id="site-nav" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#archive" onClick={closeMenu}>Projects</a>
            <a href="#journey" onClick={closeMenu}>Experience</a>
            <a href="#about" onClick={closeMenu}>About</a>
          </nav>

          <a className="nav-contact" href={`mailto:${profile.email}`}>Contact</a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="container hero-inner">
            <div className="hero-copy">
              <h1>Muhammad Zohaib builds software products.</h1>
              <p className="lead">Full-stack engineer and SaaS founder working across product, systems, and AI.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">View projects</a>
                <a className="button button-secondary" href={cvFile} target="_blank" rel="noreferrer">Read résumé</a>
              </div>
            </div>

            <figure className="hero-portrait" data-slot="hero" data-alt="Portrait of Muhammad Zohaib">
              {/* React 18 forwards the native lowercase attribute without a runtime warning. */}
              {/* eslint-disable-next-line react/no-unknown-property */}
              <img src={portrait} alt="Muhammad Zohaib" width="500" height="500" fetchpriority="high" />
              <figcaption data-keep>
                <span>{profile.role}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="systems-section" id="work">
          <div className="container systems-layout">
            <div className="section-head">
              <h2>Selected systems and product work.</h2>
              <p className="lead">Four products spanning SaaS ownership, AI workflows, marketplaces, and resilient systems.</p>
            </div>

            <ol className="systems-list">
              {featuredProjects.map((project) => (
                <li key={project.id}>
                  <article className="system-row">
                    <span className="system-index num">{project.index}</span>
                    <div className="system-title">
                      <h3>{project.name}</h3>
                      <p>{project.eyebrow}</p>
                    </div>
                    <p className="system-summary">{project.summary}</p>
                    <p className="system-stack">{project.stack.join(", ")}</p>
                    <div className="system-links">
                      {project.href && <a href={project.href} target="_blank" rel="noreferrer">Product <ExternalIcon /></a>}
                      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo <ExternalIcon /></a>}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="archive-section" id="archive">
          <div className="container">
            <div className="archive-head">
              <h2>Earlier projects remain on record.</h2>
              <p className="lead">Fourteen builds show the path from frontend studies to full-stack client work.</p>
            </div>
            <div className="archive-grid">
              {archiveProjects.map(renderArchiveProject)}
            </div>
          </div>
        </section>

        <section className="capabilities-section">
          <div className="container capabilities-layout">
            <h2>Work across the product stack.</h2>
            <dl className="capabilities-list">
              <div>
                <dt>Product interfaces</dt>
                <dd>Responsive applications, dashboards, design systems, forms, and data visualization.</dd>
              </div>
              <div>
                <dt>SaaS architecture</dt>
                <dd>APIs, authentication, tenant boundaries, queues, real-time delivery, and data modelling.</dd>
              </div>
              <div>
                <dt>Applied AI</dt>
                <dd>LLM integrations, agent workflows, retrieval, structured output, testing, and delivery.</dd>
              </div>
            </dl>
            <p className="skills-line">{skills.join(", ")}</p>
          </div>
        </section>

        <section className="experience-section" id="journey">
          <div className="container experience-layout">
            <h2>Experience from interface to ownership.</h2>
            <ol className="experience-list">
              {experience.map((item) => (
                <li key={`${item.company}-${item.period}`}>
                  <time className="num">{item.period}</time>
                  <div><h3>{item.company}</h3><p>{item.role}</p></div>
                  <p>{item.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container about-layout">
            <div className="about-copy">
              <h2>Engineering, product thinking, and teaching.</h2>
              <p className="lead">{profile.bio}</p>
              <p>I hold a BS in Computer Science from Sindh Madressatul Islam University. I care about technical ownership, maintainable systems, practical business outcomes, and helping developers turn concepts into deployed work.</p>
            </div>
            <aside className="credentials" aria-labelledby="learning-title">
              <h3 id="learning-title">Verified learning</h3>
              <ul>
                {credentials.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      <span>{item.label}<small>{item.issuer}</small></span>
                      <ExternalIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <h2>Discuss the next product.</h2>
            <p className="lead">SaaS architecture, AI applications, or a full-stack product build.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Email Muhammad</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-layout">
          <div><strong>{profile.fullName}</strong><span>{profile.location}</span></div>
          <div className="footer-links">
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.links.product} target="_blank" rel="noreferrer">TaleeemPortal</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
