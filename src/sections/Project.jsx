const featuredProjects = [
  {
    number: "01",
    variant: "taliro",
    category: "Flagship · Full-Stack MERN + AI",
    title: "Taliro AI",
    description:
      "A production full-stack AI chat platform powered by the Google Gemini SDK (@google/genai). Features real-time SSE token streaming over POST, mid-stream abort that preserves partial replies, JWT + bcrypt authentication with strict per-user data isolation, smart auto-generated titles, inline rename, voice input/TTS, and tiered rate limiting.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "SSE Streaming",
      "JWT",
      "bcryptjs",
      "Gemini SDK",
    ],
    github: "https://github.com/amitsharma597/taliro-ai",
    demo: "https://taliro-ai.vercel.app/",
    note: "Free-tier Render backend may take ~30–60s to wake on first request. Any test email works for signup.",
  },
  {
    number: "02",
    variant: "expense",
    category: "Featured · Full-Stack MERN + AI",
    title: "Expense Tracker (MERN)",
    description:
      "A full-stack personal expense management application built with the MERN stack. Lets users securely register and log in with JWT authentication, perform full CRUD operations on expenses, review spending analytics, and chat with an integrated Gemini-powered AI assistant.",
    technologies: [
      "React",
      "React Router",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Gemini API",
      "CSS3",
    ],
    github: "https://github.com/amitsharma597/mern-expense-tracker",
    demo: "https://mern-expense-tracker-kappa.vercel.app/",
    note: "Free-tier Render backend may take ~30–60s to wake on first request.",
  },
];

const secondaryProjects = [
  {
    number: "03",
    category: "React + OMDb API",
    type: "movies",
    title: "Movie Search App",
    description:
      "A modern movie search application built with React and powered by the OMDb API. Search for movies and TV shows, explore detailed information, and save favorites with a clean, responsive UI.",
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
    number: "04",
    category: "Frontend · Local Storage",
    type: "todo",
    title: "Todo App (DailyFlow)",
    description:
      "A task management application with task creation, deletion, completion tracking, a light/dark theme toggle, and Local Storage persistence.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    github: "https://github.com/amitsharma597/DailyFlow",
    demo: "https://dailyflow100.netlify.app/",
  },
];

function TaliroMockup() {
  return (
    <div className="project-preview project-preview--taliro" aria-hidden="true">
      <div className="preview-bar">
        <div className="preview-dots">
          <i />
          <i />
          <i />
        </div>
        <span>POST /api/chat/stream · SSE</span>
      </div>

      <div className="mock-chat-shell">
        <div className="mock-chat-sidebar">
          <div className="mock-chat-brand">
            <span className="mock-chat-dot" />
            Taliro AI
          </div>
          <div className="mock-chat-item active">SSE Bearer Auth</div>
          <div className="mock-chat-item">MongoDB Indexes</div>
          <div className="mock-chat-item">Express Limiter</div>
        </div>

        <div className="mock-chat-main">
          <div className="mock-msg mock-msg--user">
            Why use fetch() instead of EventSource for SSE?
          </div>

          <div className="mock-msg mock-msg--ai">
            <span className="mock-msg-tag">Taliro · gemini-3.8-flash</span>
            <p>
              <code>fetch()</code> supports POST JSON bodies and{" "}
              <code>Authorization: Bearer</code> headers, while{" "}
              <code>AbortController</code> preserves partial replies on stop.
              <span className="mock-stream-cursor" />
            </p>
          </div>

          <div className="mock-chat-footer">
            <span className="mock-stream-pill">
              <span className="live-dot" />
              Streaming
            </span>
            <span>Auto-title · JWT Isolated</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpenseMockup() {
  return (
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
            <strong>Live Views</strong>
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
  );
}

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
              Production-deployed full-stack AI apps and responsive frontend
              builds engineered end-to-end.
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
          {/* Featured Full-Width Projects (both left text / right preview) */}
          {featuredProjects.map((project) => (
            <article
              key={project.number}
              className={`glass-card project-card project-card--flagship reveal ${
                project.variant === "taliro" ? "project-card--taliro" : ""
              }`}
            >
              <div className="project-copy">
                <div className="project-meta">
                  <span className="project-num">{project.number}</span>
                  <span
                    className={`project-badge ${
                      project.variant === "taliro"
                        ? "project-badge--violet"
                        : ""
                    }`}
                  >
                    {project.category}
                  </span>
                </div>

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
                    GitHub Repo ↗
                  </a>
                </div>

                {project.note && <p className="project-note">{project.note}</p>}
              </div>

              {project.variant === "taliro" ? (
                <TaliroMockup />
              ) : (
                <ExpenseMockup />
              )}
            </article>
          ))}

          {/* Secondary Bento Cards (Movie Search + DailyFlow) */}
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
