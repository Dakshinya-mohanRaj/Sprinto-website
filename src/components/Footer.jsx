import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { liveSite } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>Campus printing, made simple.</span>
        <div className="footer-links">
          <a href="mailto:sprinto.support@gmail.com">
            <Mail size={15} /> Support
          </a>
          <a href="tel:+917010941844">
            <Phone size={15} /> Contact
          </a>
          <a href={liveSite} target="_blank" rel="noreferrer">
            Live website <ArrowUpRight size={14} />
          </a>
        </div>
        <small>© 2026 Sprinto · Product walkthrough</small>
      </div>
    </footer>
  );
}
