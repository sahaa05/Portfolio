import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Contact</p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="contact-title">Let's build something.</h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="contact-sub">
            Open to software engineering roles and interesting collaborations.
            Reach out directly, or find me around the web.
          </p>
        </Reveal>

        <Reveal delay={180} className="contact-links">
          <a href="mailto:sahaanisha05@gmail.com" className="contact-link">
            <span className="contact-label">Email</span>
            <span className="contact-value">sahaanisha05@gmail.com</span>
          </a>

          <a
            href="https://github.com/sahaa05"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <span className="contact-label">GitHub</span>
            <span className="contact-value">github.com/sahaa05</span>
          </a>

          <a
            href="https://www.linkedin.com/in/anisha-saha/"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">Connect on LinkedIn</span>
          </a>
        </Reveal>
      </div>

      <style>{`
        section#contact {
          padding-bottom: 0;
        }

        .contact-title {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          margin-bottom: 16px;
          max-width: 14ch;
        }

        .contact-sub {
          color: var(--graphite);
          font-size: 16px;
          max-width: 48ch;
          margin-bottom: 40px;
        }

        .contact-links {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--line);
        }

        .contact-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 0;
          border-bottom: 1px solid var(--line);
          transition: padding-left 0.2s ease, color 0.2s ease;
        }

        .contact-link:hover {
          padding-left: 8px;
          color: var(--signal);
        }

        .contact-label {
          font-family: var(--mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--graphite);
        }

        .contact-value {
          font-size: 16px;
        }

        .footer {
          margin-top: 56px;
          padding: 22px 0;
          border-top: 1px solid var(--line);
        }

        .footer-inner {
          display: flex;
          justify-content: space-between;
          font-family: var(--mono);
          font-size: 12px;
          color: var(--graphite);
        }

        @media (max-width: 480px) {
          .contact-value {
            font-size: 14px;
            text-align: right;
          }
        }
      `}</style>
    </section>
  );
}
