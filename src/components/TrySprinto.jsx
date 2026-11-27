import { useState } from 'react';
import { GraduationCap, Store } from 'lucide-react';
import Reveal from './Reveal';
import ShopExperience from './ShopExperience';
import StudentExperience from './StudentExperience';

const experiences = [
  {
    id: 'student',
    label: 'Student Experience',
    icon: GraduationCap,
    description: 'Pick a sample PDF, set print preferences, review the estimate and complete a simulated checkout.',
    action: 'Start student demo',
  },
  {
    id: 'shop',
    label: 'Print Shop Experience',
    icon: Store,
    description: 'Review incoming sample orders, open details and move a demo order through Pending, Processing and Completed.',
    action: 'Open shop demo',
  },
];

export default function TrySprinto() {
  const [experience, setExperience] = useState('student');
  const active = experiences.find((item) => item.id === experience);

  return (
    <main id="try" className="try-page">
      <section className="try-hero wrap">
        <Reveal className="try-hero-copy">
          <div className="eyebrow"><span className="pulse" /> Interactive product demo</div>
          <h1>Try Sprinto from <em>both sides.</em></h1>
          <p>
            Explore the student ordering journey and the print shop workflow in one place. Both
            demos use local sample data, so nothing is sent anywhere.
          </p>
        </Reveal>
      </section>

      <section className="experience-section wrap" aria-label="Choose an experience">
        <div className="experience-switch" role="tablist" aria-label="Sprinto demo experiences">
          {experiences.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                className={experience === item.id ? 'experience-card selected' : 'experience-card'}
                role="tab"
                aria-selected={experience === item.id}
                aria-controls="experience-panel"
                onClick={() => setExperience(item.id)}
              >
                <span className="experience-icon"><Icon size={23} /></span>
                <span className="experience-copy">
                  <b>{item.label}</b>
                  <small>{item.description}</small>
                  <span className="experience-action">{item.action}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="experience-panel" id="experience-panel" role="tabpanel" aria-labelledby={`tab-${experience}`}>
          <div className="experience-panel-head">
            <span className="eyebrow">Now exploring</span>
            <h2>{active.label}</h2>
          </div>
          {experience === 'student' ? <StudentExperience /> : <ShopExperience />}
        </div>
      </section>
    </main>
  );
}
