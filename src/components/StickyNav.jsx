import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  ['Work', 'work'],
  ['Services', 'capabilities'],
  ['Profile', 'about'],
];

export default function StickyNav({ currentPage = 'home' }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="operator-nav">
      <nav className="operator-container operator-nav__inner" aria-label="Primary navigation">
        <Link to="/" className="operator-nav__brand" aria-label="Operator.ink home">
          <img
            src="/operator-wordmark.png"
            alt=""
            width="900"
            height="259"
            className="operator-wordmark"
          />
        </Link>

        <div className="operator-nav__desktop">
          {links.map(([label, id]) => (
            <Link
              key={id}
              to={`/#${id}`}
              className="operator-nav__link"
            >
              {label}
            </Link>
          ))}
          <Link
            to="/Portal"
            aria-current={currentPage === 'portal' ? 'page' : undefined}
            className="operator-nav__utility"
          >
            Client sign in
          </Link>
          <Link to="/#contact" className="operator-nav__cta">
            Discuss a project
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="operator-nav__toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-navigation" className="operator-nav__mobile">
          <div className="operator-container">
            {links.map(([label, id]) => (
              <Link
                key={id}
                to={`/#${id}`}
                onClick={closeMenu}
                className="operator-nav__mobile-link"
              >
                {label}
              </Link>
            ))}
            <Link to="/Portal" onClick={closeMenu} className="operator-nav__mobile-link">
              Client sign in
            </Link>
            <Link to="/#contact" onClick={closeMenu} className="operator-nav__mobile-cta">
              Discuss a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
