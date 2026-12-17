const flagshipProject = {
  number: "01",
  category: "Flagship · Full-Stack MERN + AI",
  title: "Expense Tracker (MERN)",
  description:
    "A full-stack expense management application built with the MERN stack. Allows users to securely manage their expenses, track spending activity, view analytics, and interact with an integrated AI assistant.",
  technologies: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "JWT",
    "Gemini API",
    "JavaScript",
    "CSS3",
  ],
  github: "https://github.com/amitsharma597/mern-expense-tracker",
  demo: "https://mern-expense-tracker-kappa.vercel.app/",
};

const secondaryProjects = [
  {
    number: "02",
    category: "React + OMDb API",
    type: "movies",
    title: "Movie Search App",
    description:
      "A modern movie search application built with React and powered by the OMDb API. Search for movies and TV shows, explore detailed information, and save favorite movies with a clean, responsive UI.",
    technologies: [
      "React",
      "JavaScript",
      "CSS3",
      "OMDb API",
      "Vite",
      "Local Storage",
    ],
    github: "https://github.com/amitsharma597/Movie-search-app",
    demo: "https://movie-search-app-psi-ochre.vercel.app/",
  },
  {
    number: "03",
    category: "Frontend · Local Storage",
    type: "todo",
    title: "Todo App (DailyFlow)",
    description:
      "A task management application with task creation, deletion, completion tracking, a theme toggle, and Local Storage persistence.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    github: "https://github.com/amitsharma597/DailyFlow",
    demo: "https://dailyflow100.netlify.app/",
  },
];

function Project() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-top reveal">
          <div className="section-header">
            <p className="section-kicker">
              <span className="section-kicker-dot" />
              SOME THINGS I&apos;VE BUILT
            </p>
            <h2 className="section-title">
              Featured <span className="serif-italic">Projects.</span>
            </h2>
            <p className="section-description">
              A selection of projects I&apos;ve built while learning and
              improving my development skills.
            </p>
          </div>

          <a
            href="https://github.com/amitsharma597"
            target="_blank"
            rel="noreferrer noopener"
            className="projects-github"
          >
            More on GitHub <span>↗</span>
          </a>
        </div>

        <div className="projects-bento">
          {/* Flagship Full-Width Project */}
          <article className="glass-card project-card project-card--flagship reveal">
            <div>
              <div className="project-meta">
                <span className="project-num">{flagshipProject.number}</span>
                <span className="project-badge">
                  {flagshipProject.category}
                </span>
              </div>

              <h3>{flagshipProject.title}</h3>
              <p className="project-description">
                {flagshipProject.description}
              </p>

              <div className="project-tech">
                {flagshipProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={flagshipProject.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="project-link project-link--demo"
                >
                  <span className="live-dot" />
                  Live Demo ↗
                </a>
                <a
                  href={flagshipProject.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="project-link"
                >
                  GitHub Repo ↗
                </a>
              </div>
            </div>

            {/* Bespoke Finance + AI Dashboard Mockup */}
            <div className="project-preview" aria-hidden="true">
              <div className="preview-bar">
                <div className="preview-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>expense-tracker · analytics</span>
              </div>

              <div className="mock-finance">
                <div className="mock-stat-row">
                  <div className="mock-stat">
                    <span>AUTH</span>
                    <strong>JWT Secured</strong>
                  </div>
                  <div className="mock-stat">
                    <span>ANALYTICS</span>
                    <strong>Live Charts</strong>
                  </div>
                  <div className="mock-stat">
                    <span>DATABASE</span>
                    <strong>MongoDB</strong>
                  </div>
                </div>

                <div className="mock-chart-bars">
                  <span style={{ height: "45%" }} />
                  <span style={{ height: "72%" }} />
                  <span style={{ height: "54%" }} />
                  <span style={{ height: "90%" }} />
                  <span style={{ height: "64%" }} />
                  <span style={{ height: "82%" }} />
                  <span style={{ height: "48%" }} />
                </div>

                <div className="mock-ai-pill">
                  <span>✦</span>
                  <span>
                    Gemini AI Assistant: &quot;Top category this month...&quot;
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary Bento Cards */}
          {secondaryProjects.map((project) => (
            <article
              className="glass-card project-card reveal"
              key={project.number}
            >
              <div className="project-meta">
                <span className="project-num">{project.number}</span>
                <span className="project-badge">{project.category}</span>
              </div>

              {project.type === "movies" ? (
                <div className="project-preview" aria-hidden="true">
                  <div className="preview-bar">
                    <div className="preview-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <span>omdb-api · search &amp; favorites</span>
                  </div>
                  <div className="mock-movies">
                    <div className="mock-poster">
                      <div className="mock-poster-art">★ 8.8</div>
                      <div className="mock-poster-line" />
                      <div className="mock-poster-line short" />
                    </div>
                    <div className="mock-poster">
                      <div className="mock-poster-art">★ 8.6</div>
                      <div className="mock-poster-line" />
                      <div className="mock-poster-line short" />
                    </div>
                    <div className="mock-poster">
                      <div className="mock-poster-art">★ 9.0</div>
                      <div className="mock-poster-line" />
                      <div className="mock-poster-line short" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="project-preview" aria-hidden="true">
                  <div className="preview-bar">
                    <div className="preview-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <span>dailyflow · tasks &amp; theme</span>
                  </div>
                  <div className="mock-todos">
                    <div className="mock-todo-row done">
                      <span>
                        <span className="mock-check">✓</span>Build responsive UI
                      </span>
                      <span>Done</span>
                    </div>
                    <div className="mock-todo-row done">
                      <span>
                        <span className="mock-check">✓</span>LocalStorage sync
                      </span>
                      <span>Done</span>
                    </div>
                    <div className="mock-todo-row">
                      <span>
                        <span className="mock-check" />
                        Ship next feature
                      </span>
                      <span>Active</span>
                    </div>
                  </div>
                </div>
              )}

              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="project-link project-link--demo"
                >
                  <span className="live-dot" />
                  Live Demo ↗
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="project-link"
                >
                  GitHub ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
