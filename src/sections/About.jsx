const pillars = [
  {
    number: "01",
    title: "Frontend Engineering",
    description:
      "Building responsive, clean interfaces with React, Vite, JavaScript, and modern CSS3.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 20h8M12 18v2" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Backend & Security",
    description:
      "Designing Node.js and Express APIs with MongoDB indexing, JWT + bcrypt auth, SSE streaming, and rate limiting.",
    icon: (
      <svg
        width="20"
        height="20"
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
    number: "03",
    title: "Shipping & Problem Solving",
    description:
      "Deploying end-to-end apps on Vercel and Render while practicing C++ DSA and expanding into TypeScript, PostgreSQL, and Next.js.",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">
            <span className="section-kicker-dot" />
            GET TO KNOW ME
          </p>
          <h2 className="section-title">
            Turning Ideas Into <span className="serif-italic">Reality.</span>
          </h2>
        </div>

        <div className="about-bento">
          <div className="glass-card about-story reveal">
            <div>
              <p>
                I&apos;m <strong>Amit Sharma</strong>, a final-year{" "}
                <strong>BCA student (&apos;27)</strong> and full-stack developer
                focused on building reliable, responsive web applications. I
                enjoy pairing clean frontend interfaces with secure,
                well-structured backend systems.
              </p>

              <p>
                My core stack is <strong>MERN + Gemini AI</strong>—recently
                shipping <strong>Taliro AI</strong> with real-time SSE
                streaming, JWT auth, and per-user data isolation. Alongside
                full-stack projects, I practice DSA in C++ and am expanding into{" "}
                <strong>TypeScript, PostgreSQL, and Next.js</strong> ahead of
                graduation.
              </p>

              <a
                href="#projects"
                className="btn-primary"
                style={{ marginTop: "10px" }}
              >
                Explore My Work <span className="arrow">↗</span>
              </a>
            </div>

            <div className="about-metrics">
              <div className="metric-item">
                <strong>04</strong>
                <span>Live Deployed Apps</span>
              </div>
              <div className="metric-item">
                <strong>MERN + AI</strong>
                <span>Core Stack</span>
              </div>
              <div className="metric-item">
                <strong>BCA &apos;27</strong>
                <span>Graduating Class</span>
              </div>
            </div>
          </div>

          <div className="about-pillars reveal">
            {pillars.map((pillar) => (
              <article className="glass-card pillar-card" key={pillar.number}>
                <div className="pillar-icon">{pillar.icon}</div>
                <div>
                  <div className="pillar-top">
                    <span className="pillar-num">{pillar.number}</span>
                    <h3>{pillar.title}</h3>
                  </div>
                  <p>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
