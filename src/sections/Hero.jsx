import { useEffect, useState } from "react";

const roles = [
  "Full-Stack MERN Developer",
  "Backend & REST API Builder",
  "React & JavaScript Developer",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const isComplete = displayText === currentRole;

    const timer = setTimeout(
      () => {
        if (!deleting && isComplete) {
          setDeleting(true);
          return;
        }

        if (deleting && displayText === "") {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }

        setDisplayText(
          deleting
            ? currentRole.slice(0, displayText.length - 1)
            : currentRole.slice(0, displayText.length + 1),
        );
      },
      isComplete && !deleting ? 1300 : deleting ? 36 : 80,
    );

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIndex]);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-status">
              <span className="status-pulse" />
              AVAILABLE FOR OPPORTUNITIES
            </p>

            <h1>
              Building web apps that feel{" "}
              <span className="serif-italic">crafted</span>, not just coded.
            </h1>

            <h2 className="hero-role">
              <span className="hero-role-prefix">&gt;_</span>
              <span>{displayText}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </h2>

            <p className="hero-description">
              Hi, I&apos;m <strong>Amit Sharma</strong>. I build full-stack web
              applications with the MERN stack and Gemini AI—from real-time SSE
              streaming and JWT-secured APIs to clean, responsive interfaces.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                View Projects <span className="arrow">↗</span>
              </a>

              <a href="#contact" className="btn-secondary">
                Get in Touch
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/amitsharma597"
                target="_blank"
                rel="noreferrer noopener"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/amit-sharma-157572320/"
                target="_blank"
                rel="noreferrer noopener"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-stage">
            <div className="stage-glow" aria-hidden="true" />

            <div className="floating-pill floating-pill--top">
              <span className="status-pulse" />
              Taliro AI · Live SSE + JWT
            </div>

            <div className="terminal-card">
              <div className="terminal-header">
                <div className="terminal-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="terminal-tabs">
                  <button
                    type="button"
                    className={`terminal-tab ${activeTab === "profile" ? "active" : ""}`}
                    onClick={() => setActiveTab("profile")}
                  >
                    amit.config.ts
                  </button>
                  <button
                    type="button"
                    className={`terminal-tab ${activeTab === "stack" ? "active" : ""}`}
                    onClick={() => setActiveTab("stack")}
                  >
                    stack.json
                  </button>
                </div>
              </div>

              <div className="terminal-body">
                {activeTab === "profile" ? (
                  <>
                    <div className="code-line">
                      <span className="line-num">1</span>
                      <span>
                        <span className="tok-kw">export const</span>{" "}
                        <span className="tok-fn">developer</span>{" "}
                        <span className="tok-punc">= &#123;</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">2</span>
                      <span>
                        &nbsp;&nbsp;<span className="tok-prop">name</span>
                        <span className="tok-punc">:</span>{" "}
                        <span className="tok-str">&quot;Amit Sharma&quot;</span>
                        <span className="tok-punc">,</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">3</span>
                      <span>
                        &nbsp;&nbsp;<span className="tok-prop">education</span>
                        <span className="tok-punc">:</span>{" "}
                        <span className="tok-str">
                          &quot;BCA &apos;27&quot;
                        </span>
                        <span className="tok-punc">,</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">4</span>
                      <span>
                        &nbsp;&nbsp;<span className="tok-prop">focus</span>
                        <span className="tok-punc">:</span>{" "}
                        <span className="tok-str">
                          &quot;Full-Stack MERN &amp; AI&quot;
                        </span>
                        <span className="tok-punc">,</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">5</span>
                      <span>
                        &nbsp;&nbsp;<span className="tok-prop">craft</span>
                        <span className="tok-punc">: [</span>
                        <span className="tok-str">&quot;SSE&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;REST APIs&quot;</span>
                        <span className="tok-punc">],</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">6</span>
                      <span>
                        &nbsp;&nbsp;<span className="tok-prop">openToWork</span>
                        <span className="tok-punc">:</span>{" "}
                        <span className="tok-bool">true</span>
                        <span className="tok-punc">,</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">7</span>
                      <span>
                        &nbsp;&nbsp;<span className="tok-fn">ship</span>
                        <span className="tok-punc">: () =&gt;</span>{" "}
                        <span className="tok-str">
                          &quot;ideas → production&quot;
                        </span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">8</span>
                      <span className="tok-punc">&#125;;</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="code-line">
                      <span className="line-num">1</span>
                      <span className="tok-punc">&#123;</span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">2</span>
                      <span>
                        &nbsp;&nbsp;
                        <span className="tok-prop">&quot;frontend&quot;</span>
                        <span className="tok-punc">: [</span>
                        <span className="tok-str">&quot;React&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;JS&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;CSS3&quot;</span>
                        <span className="tok-punc">],</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">3</span>
                      <span>
                        &nbsp;&nbsp;
                        <span className="tok-prop">&quot;backend&quot;</span>
                        <span className="tok-punc">: [</span>
                        <span className="tok-str">&quot;Node&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;Express&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;JWT&quot;</span>
                        <span className="tok-punc">],</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">4</span>
                      <span>
                        &nbsp;&nbsp;
                        <span className="tok-prop">&quot;dataAndAI&quot;</span>
                        <span className="tok-punc">: [</span>
                        <span className="tok-str">&quot;MongoDB&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;Gemini SDK&quot;</span>
                        <span className="tok-punc">],</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">5</span>
                      <span>
                        &nbsp;&nbsp;
                        <span className="tok-prop">&quot;dsa&quot;</span>
                        <span className="tok-punc">: [</span>
                        <span className="tok-str">&quot;C++&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;LeetCode&quot;</span>
                        <span className="tok-punc">],</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">6</span>
                      <span>
                        &nbsp;&nbsp;
                        <span className="tok-prop">&quot;learning&quot;</span>
                        <span className="tok-punc">: [</span>
                        <span className="tok-str">&quot;TS&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;PostgreSQL&quot;</span>
                        <span className="tok-punc">,</span>{" "}
                        <span className="tok-str">&quot;Next.js&quot;</span>
                        <span className="tok-punc">]</span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">7</span>
                      <span>
                        &nbsp;&nbsp;
                        <span className="tok-cmt">
                          // Shipping &amp; leveling up
                        </span>
                      </span>
                    </div>
                    <div className="code-line">
                      <span className="line-num">8</span>
                      <span className="tok-punc">&#125;</span>
                    </div>
                  </>
                )}
              </div>

              <div className="terminal-footer">
                <span className="terminal-badge-live">
                  <span className="live-dot" />
                  open to SWE / full-stack roles
                </span>
                <span>UTF-8 · MERN</span>
              </div>
            </div>

            <div className="floating-pill floating-pill--bottom">
              <span>⚡</span> React · Node · MongoDB · C++
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
