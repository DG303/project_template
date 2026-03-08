"use client";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact__inner">
        <h2 id="contact-heading" className="contact__heading">
          Ready to get started?
        </h2>
        <p className="contact__intro">
          Reach out to learn how AetherOps can transform your operations.
        </p>
        <a
          href="mailto:hello@aetherops.ai"
          className="contact__cta"
          aria-label="Email AetherOps at hello@aetherops.ai"
        >
          hello@aetherops.ai
        </a>
      </div>

      <style jsx>{`
        .contact {
          padding: var(--space-4xl) var(--space-lg);
          background: var(--color-bg-elevated);
          border-top: 1px solid var(--color-border);
        }

        .contact__inner {
          max-width: var(--max-width);
          margin: 0 auto;
          text-align: center;
        }

        .contact__heading {
          font-size: var(--text-3xl);
          font-weight: 700;
          margin-bottom: var(--space-md);
          color: var(--color-text);
        }

        .contact__intro {
          color: var(--color-text-muted);
          font-size: var(--text-lg);
          margin-bottom: var(--space-xl);
        }

        .contact__cta {
          display: inline-block;
          padding: var(--space-md) var(--space-xl);
          font-size: var(--text-lg);
          font-weight: 600;
          color: var(--color-accent-hover);
          background: var(--color-accent-muted);
          border: 1px solid var(--color-accent-hover);
          border-radius: var(--radius-lg);
          transition: background 0.2s;
          text-decoration: none;
        }

        .contact__cta:hover {
          background: rgba(99, 102, 241, 0.25);
          text-decoration: none;
        }

        @media (min-width: 768px) {
          .contact__heading {
            font-size: var(--text-4xl);
          }
        }
      `}</style>
    </section>
  );
}
