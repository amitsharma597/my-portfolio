const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React",
      "React Router",
      "Responsive Design",
    ],
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    title: "Backend & Security",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "SSE Streaming",
      "JWT",
      "bcryptjs",
      "Helmet",
      "Rate Limiting",
    ],
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="8" rx="2" />
        <rect x="2" y="13" width="20" height="8" rx="2" />
        <path d="M6 7h.01M6 17h.01" />
      </svg>
    ),
  },
  {
    title: "Database & AI",
    skills: [
      "MongoDB",
      "Mongoose",
      "MongoDB Atlas",
      "Compound Indexing",
      "Gemini SDK",
    ],
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    title: "Languages & Workflow",
    skills: [
      "C++ (DSA)",
      "Git",
      "GitHub",
      "Vite",
      "Postman",
      "Vercel",
      "Render",
    ],
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
];

const exploringSkills = ["TypeScript", "PostgreSQL", "SQL", "Next.js"];

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">
            <span className="section-kicker-dot" />
            TECHNOLOGIES &amp; EXPERTISE
          </p>
          <h2 className="section-title">
            My Technical <span className="gradient-text">Toolkit.</span>
          </h2>
          <p className="section-description">
            The core technologies and tools I use to architect, secure, and
            deploy full-stack web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="glass-card skill-card reveal" key={group.title}>
              <div className="skill-head">
                <span className="skill-icon">{group.icon}</span>
                <span className="skill-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="skills-next reveal">
          <span className="skills-next-label">Currently Exploring</span>
          <div className="skills-next-tags">
            {exploringSkills.map((skill) => (
              <span className="skill-tag skill-tag--next" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
