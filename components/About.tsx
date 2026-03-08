"use client";

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about__inner">
        <h2 id="about-heading" className="about__heading">
          Built for trust
        </h2>
        <div className="about__content">
          <p className="about__text">
            AetherOps brings enterprise-grade reliability to teams of all sizes.
            Our AI operations platform is designed for security-conscious
            organizations that need automation without compromise.
          </p>
          <ul className="about__list">
            <li>Secure by design — SOC 2 ready infrastructure</li>
            <li>Transparent AI — explainable decisions and audit trails</li>
            <li>Your data, your control — no training on your data</li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .about {
          padding: var(--space-4xl) var(--space-lg);
        }

        .about__inner {
          max-width: var(--max-width);
          margin: 0 auto;
        }

        .about__heading {
          font-size: var(--text-3xl);
          font-weight: 700;
          text-align: center;
          margin-bottom: var(--space-2xl);
          color: var(--color-text);
        }

        .about__content {
          max-width: 40rem;
          margin: 0 auto;
        }

        .about__text {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
          line-height: 1.7;
          margin-bottom: var(--space-xl);
        }

        .about__list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .about__list li {
          position: relative;
          padding-left: var(--space-xl);
          font-size: var(--text-base);
          color: var(--color-text);
        }

        .about__list li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--color-accent);
          font-weight: 700;
        }

        @media (min-width: 768px) {
          .about__heading {
            font-size: var(--text-4xl);
          }
        }
      `}</style>
    </section>
  );
}
