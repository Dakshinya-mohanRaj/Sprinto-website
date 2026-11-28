import { Clock3, GraduationCap, Printer, Sparkles, Target } from 'lucide-react';
import Reveal from './Reveal';

export default function StoryPage() {
  return (
    <section className="story-section" id="story">
      <Reveal className="wrap story-inner">
        <div className="story-heading">
          <div className="eyebrow">About Sprinto</div>
          <h2>
            A Campus Need, <em>Turned Into a Clearer Flow</em>
          </h2>
          <p className="story-kicker">A Campus Problem. An Engineering Solution.</p>
          <p className="story-signal">
            <mark className="story-highlight">Campus printing</mark> → <mark className="story-highlight">Long queues</mark>
            <br />
            <mark className="story-highlight">Simpler printing</mark> → <mark className="story-highlight">Reduced manual work</mark>
          </p>
        </div>

        <div className="story-copy">
          <section className="story-block">
            <h3><span className="story-icon"><Sparkles size={16} /></span> What is Sprinto?</h3>
            <p className="story-lead">
              Sprinto is a <mark className="story-highlight">campus printing platform</mark> that makes
              printing easier for students and print shop staff. Students place print orders online
              and collect them directly from the shop counter.
            </p>
          </section>

          <section className="story-block">
            <h3><span className="story-icon"><Clock3 size={16} /></span> Why We Created Sprinto</h3>
            <p>
              As engineering students, we faced <mark className="story-highlight">long queues</mark> and
              waiting times at campus Xerox shops. We wanted to solve this everyday problem through a
              simple digital solution.
            </p>
          </section>

          <section className="story-block">
            <h3><span className="story-icon"><Printer size={16} /></span> How Sprinto Helps</h3>
            <ul className="story-help-list">
              <li>
                <b>For Students:</b> Place print orders online, avoid long queues, and save valuable time.
              </li>
              <li>
                <b>For Print Shops:</b> Reduce <mark className="story-highlight">repetitive manual work</mark>{' '}
                with printing preferences included in each order, making processing simpler.
              </li>
            </ul>
          </section>

          <section className="story-block">
            <h3><span className="story-icon"><GraduationCap size={16} /></span> Built by Engineering Students</h3>
            <p>
              Sprinto was developed from our real campus experience. We turned an everyday problem into
              a <mark className="story-highlight">practical technology solution</mark>.
            </p>
          </section>

          <section className="story-block story-vision">
            <h3><span className="story-icon"><Target size={16} /></span> Our Vision</h3>
            <p>
              To make campus printing <mark className="story-highlight">faster, more convenient</mark>,
              and easier for both students and print shop staff.
            </p>
          </section>
        </div>
      </Reveal>
    </section>
  );
}
