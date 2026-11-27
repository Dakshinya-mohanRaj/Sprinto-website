import { FileText, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { infoPages } from '../data/content';

const infoIcons = {
  sparkles: Sparkles,
  mail: Mail,
  shield: ShieldCheck,
  file: FileText,
};

export default function InfoPages() {
  return (
    <section className="section wrap pages-section" id="pages">
      <Reveal className="section-head">
        <div>
          <div className="eyebrow">Beyond the order</div>
          <h2>
            Get to know <em>Sprinto.</em>
          </h2>
        </div>
        <p>Helpful information is never far away. These pages explain the service and how to get support.</p>
      </Reveal>
      <div className="info-grid">
        {infoPages.map((page, index) => {
          const Icon = infoIcons[page.icon];
          return (
            <Reveal key={page.title} delay={index * 70}>
              <article className="info-card">
                <div className="info-card-top">
                  <span className="info-icon">
                    <Icon size={22} />
                  </span>
                  <span className="info-number">0{index + 1}</span>
                </div>
                <div className="info-card-copy">
                  <span>Information</span>
                  <h3>{page.title}</h3>
                  <p>{page.description}</p>
                </div>
                <span className="info-card-line" aria-hidden="true" />
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
