'use client';

import { useState } from 'react';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header" role="banner">
      <div className="header__inner">
        <a href="/" className="header__logo" aria-label="AetherOps home">
          AetherOps
        </a>

        <button
          type="button"
          className="header__menu-btn"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="header__menu-icon" aria-hidden>
            {menuOpen ? '✕' : '☰'}
          </span>
        </button>

        <nav
          id="nav-menu"
          className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="header__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="header__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(10, 10, 15, 0.9);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--color-border);
        }

        .header__inner {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: var(--space-md) var(--space-lg);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-lg);
        }

        .header__logo {
          font-size: var(--text-xl);
          font-weight: 700;
          color: var(--color-text);
          text-decoration: none;
        }

        .header__logo:hover {
          text-decoration: none;
          color: var(--color-accent);
        }

        .header__menu-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.5rem;
          height: 2.5rem;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-text);
          cursor: pointer;
        }

        .header__menu-btn:hover {
          background: var(--color-bg-elevated);
        }

        @media (min-width: 768px) {
          .header__menu-btn {
            display: none;
          }
        }

        .header__nav {
          display: none;
        }

        .header__nav--open {
          display: block;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--color-bg-elevated);
          border-bottom: 1px solid var(--color-border);
        }

        @media (min-width: 768px) {
          .header__nav,
          .header__nav--open {
            display: block;
            position: static;
            background: transparent;
            border: none;
          }
        }

        .header__list {
          list-style: none;
          padding: var(--space-lg);
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        @media (min-width: 768px) {
          .header__list {
            flex-direction: row;
            padding: 0;
            gap: var(--space-xl);
          }
        }

        .header__link {
          color: var(--color-text-muted);
          font-size: var(--text-base);
          transition: color 0.2s;
        }

        .header__link:hover {
          color: var(--color-text);
          text-decoration: none;
        }
      `}</style>
    </header>
  );
}
