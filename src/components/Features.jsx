import { CreditCard, Layers3, MapPin, Search, Settings2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { features, liveSite } from '../data/content';

const featureIcons = {
  layers: Layers3,
  settings: Settings2,
  card: CreditCard,
  pin: MapPin,
  search: Search,
  shield: ShieldCheck,
};

export default function Features() {
  return (
    <section className="feature-band" id="features">
      <div className="wrap feature-wrap">
        <Reveal className="feature-intro">
          <div className="eyebrow light">Made for campus life</div>
          <h2>
            Small details. <em>Big convenience.</em>
          </h2>
          <p>
            Everything in the Sprinto flow is built around the way students actually print and
            collect their work.
          </p>
          <a className="feature-link" href={liveSite} target="_blank" rel="noreferrer">
            Try the experience <ArrowUpRight size={16} />
          </a>
        </Reveal>
        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = featureIcons[feature.icon];
            return (
              <Reveal as="article" className="feature-card" key={feature.title} delay={index * 60}>
                <span className="feature-icon">
                  <Icon size={21} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
