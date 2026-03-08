"use client";

const footerLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        <div className="footer__top">
          <a href="/" className="footer__logo" aria-label="AetherOps home">
            AetherOps
          </a>
          <nav aria-label="Footer navigation">
            <ul className="footer__links">
              {footerLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} AetherOps. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          padding: var(--space-2xl) var(--space-lg);
          border-top: 1px solid var(--color-border);
        }

        .footer__inner {
          max-width: var(--max-width);
          margin: 0 auto;
        }

        .footer__top {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }

        @media (min-width: 640px) {
          .footer__top {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .footer__logo {
          font-size: var(--text-lg);
          font-weight: 700;
          color: var(--color-text);
          text-decoration: none;
        }

        .footer__logo:hover {
          text-decoration: none;
          color: var(--color-accent);
        }

        .footer__links {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
        }

        .footer__link {
          color: var(--color-text-muted);
          font-size: var(--text-sm);
          transition: color 0.2s;
        }

        .footer__link:hover {
          color: var(--color-text);
          text-decoration: none;
        }

        .footer__bottom {
          padding-top: var(--space-lg);
          border-top: 1px solid var(--color-border);
        }

        .footer__copy {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
        }
      `}</style>
    </footer>
  );
}
