import { ArrowLeft, ArrowRight, GraduationCap, Store } from 'lucide-react';
import Reveal from './Reveal';

const experiences = [
  {
    id: 'student',
    route: 'try/student',
    label: 'Student Experience',
    icon: GraduationCap,
    description: 'Place a sample print order from a student phone.',
    action: 'Open student demo',
  },
  {
    id: 'shop',
    route: 'try/shop',
    label: 'Shop Experience',
    icon: Store,
    description: 'Process incoming print orders from a shop computer.',
    action: 'Open shop demo',
  },
];

export default function TrySprinto({ onSelect, onBack }) {
  return (
    <main id="try" className="try-page">
      <section className="try-hero wrap">
        <a
          className="demo-back try-back"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
        >
          <ArrowLeft size={15} /> Back to Home
        </a>
        <Reveal className="try-hero-copy">
          <div className="eyebrow"><span className="pulse" /> Interactive product demo</div>
          <h1>Choose your <em>Sprinto experience.</em></h1>
          <p>Two ways to explore campus printing from both sides.</p>
        </Reveal>
      </section>

      <section className="experience-section wrap" aria-label="Choose an experience">
        <div className="experience-switch">
          {experiences.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`experience-card experience-card-${item.id}`}
                onClick={() => onSelect(item.route)}
              >
                <span className="experience-icon"><Icon size={23} /></span>
                <span className="experience-copy">
                  <b>{item.label}</b>
                  <small>{item.description}</small>
                  <span className="experience-action">{item.action} <ArrowRight size={14} /></span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
