"use client";

const services = [
  {
    title: 'Automation',
    description:
      'AI-driven workflows that orchestrate complex operations, reduce manual toil, and scale with your infrastructure.',
  },
  {
    title: 'Observability',
    description:
      'Unified visibility into your systems. Correlate signals, detect anomalies, and get actionable insights in real time.',
  },
  {
    title: 'Reliability',
    description:
      'Proactive incident prevention and intelligent remediation. Keep services healthy and minimize downtime.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="services"
      aria-labelledby="services-heading"
    >
      <div className="services__inner">
        <h2 id="services-heading" className="services__heading">
          Capabilities
        </h2>
        <p className="services__intro">
          Built for teams that need operations that scale without scaling
          headcount.
        </p>
        <ul className="services__grid">
          {services.map((service) => (
            <li key={service.title}>
              <article className="services__card">
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-desc">{service.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        .services {
          padding: var(--space-4xl) var(--space-lg);
          background: var(--color-bg-elevated);
        }

        .services__inner {
          max-width: var(--max-width);
          margin: 0 auto;
        }

        .services__heading {
          font-size: var(--text-3xl);
          font-weight: 700;
          text-align: center;
          margin-bottom: var(--space-md);
          color: var(--color-text);
        }

        .services__intro {
          text-align: center;
          color: var(--color-text-muted);
          max-width: 32rem;
          margin: 0 auto var(--space-2xl);
          font-size: var(--text-lg);
        }

        .services__grid {
          list-style: none;
          display: grid;
          gap: var(--space-lg);
          grid-template-columns: 1fr;
        }

        @media (min-width: 640px) {
          .services__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 968px) {
          .services__grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .services__card {
          padding: var(--space-xl);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-xl);
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .services__card:hover {
          border-color: var(--color-accent);
          box-shadow: 0 0 0 1px var(--color-accent);
        }

        .services__card-title {
          font-size: var(--text-xl);
          font-weight: 600;
          margin-bottom: var(--space-md);
          color: var(--color-text);
        }

        .services__card-desc {
          color: var(--color-text-muted);
          font-size: var(--text-base);
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
