"use client";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner">
        <h1 id="hero-heading" className="hero__headline">
          Intelligent operations,
          <br />
          <span className="hero__accent">powered by AI</span>
        </h1>
        <p className="hero__subheadline">
          AetherOps delivers automation, observability, and reliability for
          modern infrastructure. Let AI handle the complexity so your team can
          focus on what matters.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="hero__cta hero__cta--primary">
            Get started
          </a>
          <a href="#services" className="hero__cta hero__cta--secondary">
            Learn more
          </a>
        </div>
      </div>

      <style jsx>{`
        .hero {
          padding: var(--space-4xl) var(--space-lg);
        }

        .hero__inner {
          max-width: var(--max-width);
          margin: 0 auto;
          text-align: center;
        }

        .hero__headline {
          font-size: var(--text-4xl);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin-bottom: var(--space-xl);
          color: var(--color-text);
        }

        .hero__accent {
          color: var(--color-accent);
          background: linear-gradient(
            135deg,
            var(--color-accent),
            #a78bfa
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero__subheadline {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
          max-width: 36rem;
          margin: 0 auto var(--space-2xl);
          line-height: 1.7;
        }

        .hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          justify-content: center;
        }

        .hero__cta {
          display: inline-block;
          padding: var(--space-md) var(--space-xl);
          font-size: var(--text-base);
          font-weight: 600;
          border-radius: var(--radius-lg);
          transition: background 0.2s, color 0.2s;
          text-decoration: none;
        }

        .hero__cta--primary {
          background: #4f46e5;
          color: white;
        }

        .hero__cta--primary:hover {
          background: var(--color-accent);
          text-decoration: none;
        }

        .hero__cta--secondary {
          background: var(--color-accent-muted);
          color: var(--color-accent-hover);
          border: 1px solid var(--color-accent-hover);
        }

        .hero__cta--secondary:hover {
          background: rgba(99, 102, 241, 0.25);
          text-decoration: none;
        }

        @media (min-width: 640px) {
          .hero__headline {
            font-size: var(--text-5xl);
          }
        }

        @media (min-width: 768px) {
          .hero {
            padding: var(--space-4xl) var(--space-xl);
          }

          .hero__headline {
            font-size: var(--text-6xl);
          }

          .hero__subheadline {
            font-size: var(--text-xl);
          }
        }
      `}</style>
    </section>
  );
}
