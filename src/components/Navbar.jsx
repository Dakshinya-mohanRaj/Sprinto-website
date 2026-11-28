import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import Brand from './Brand';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'About Sprinto' },
  { id: 'try', label: 'Try Sprinto' },
];

const isActive = (page, id) => {
  if (id === 'try') return ['try', 'student', 'shop'].includes(page);
  return page === id;
};

export default function Navbar({ page, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    navigate(id);
  };

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <Brand showText onClick={(event) => go(event, 'home')} />
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            className={isActive(page, item.id) ? 'active' : ''}
            href={`#${item.id}`}
            aria-current={isActive(page, item.id) ? 'page' : undefined}
            onClick={(event) => go(event, item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="nav-cta" onClick={(event) => go(event, 'try')}>
          Try Now <ArrowRight size={16} />
        </button>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}
