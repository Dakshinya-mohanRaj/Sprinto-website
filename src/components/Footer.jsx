import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import Brand from './Brand';
import { liveSite } from '../data/content';

export default function Footer({ navigate }) {
  const go = (event, page) => {
    event.preventDefault();
    navigate(page);
  };

  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Brand onClick={(event) => go(event, 'about')} />
          <p>Campus printing, made simple for students and print shops.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#about" onClick={(event) => go(event, 'about')}>About Sprinto</a>
          <a href="#try" onClick={(event) => go(event, 'try')}>Try Sprinto</a>
          <a href={liveSite} target="_blank" rel="noreferrer">
            Live ordering site <ArrowUpRight size={14} />
          </a>
        </nav>
        <div className="footer-contact">
          <a href="mailto:sprinto.support@gmail.com"><Mail size={15} /> sprinto.support@gmail.com</a>
          <a href="tel:+917010941844"><Phone size={15} /> +91 70109 41844</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <small>© 2026 Sprinto</small>
        <span>Built for students and print shops.</span>
      </div>
    </footer>
  );
}
