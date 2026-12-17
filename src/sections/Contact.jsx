import { useState } from "react";

const EMAIL = "amitsharmahsp508@gmail.com";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="glass-card contact-panel reveal">
          <p className="section-kicker">
            <span className="section-kicker-dot" />
            GET IN TOUCH
          </p>

          <h2 className="section-title">
            Let&apos;s Work <span className="serif-italic">Together.</span>
          </h2>

          <p className="section-description contact-intro">
            I&apos;m open to discussing new projects, development opportunities,
            and collaborations. Have something in mind? Feel free to reach out.
          </p>

          <div className="contact-grid">
            <a href={`mailto:${EMAIL}`} className="contact-item">
              <span className="contact-icon">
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
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <div className="contact-info">
                <span>Email</span>
                <strong>{EMAIL}</strong>
              </div>
            </a>

            <a
              href="https://github.com/amitsharma597"
              target="_blank"
              rel="noreferrer noopener"
              className="contact-item"
            >
              <span className="contact-icon">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </span>
              <div className="contact-info">
                <span>GitHub</span>
                <strong>Explore repositories ↗</strong>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/amit-sharma-157572320/"
              target="_blank"
              rel="noreferrer noopener"
              className="contact-item"
            >
              <span className="contact-icon">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </span>
              <div className="contact-info">
                <span>LinkedIn</span>
                <strong>Connect with me ↗</strong>
              </div>
            </a>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className={`copy-email-btn ${copied ? "copied" : ""}`}
          >
            {copied
              ? "✓ Email copied to clipboard"
              : `Copy email address (${EMAIL})`}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
