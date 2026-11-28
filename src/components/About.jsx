import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function About({ onExplore }) {
  return (
    <section className="story-section" id="story">
      <Reveal className="wrap story-inner">
        <div className="story-heading">
          <div className="eyebrow">A REAL CAMPUS PROBLEM. A PRACTICAL SOLUTION.</div>
          <h2>
            Making Campus Printing <em>Easier for Everyone.</em>
          </h2>
        </div>
        <div className="story-copy">
          <p>
            Sprinto is a campus printing platform designed for both students and print shop owners. We
            built Sprinto to solve a real problem we experienced in our college – long queues,
            unnecessary waiting time and repetitive manual work at Xerox shops.
          </p>
          <p>
            With Sprinto, students can place print orders online, select their printing preferences and
            collect their prints conveniently. Print shop owners can receive orders with the required
            printing settings, reducing manual work and making order processing smoother.
          </p>
          <p>We turned an everyday campus challenge into a practical digital solution.</p>

          <div className="overview-highlights">
            <div className="overview-highlight">
              <h3>For Students:</h3>
              <p>Order prints online, avoid long queues and save valuable time.</p>
            </div>
            <div className="overview-highlight">
              <h3>For Print Shops:</h3>
              <p>Receive organized print orders with selected preferences and simplify daily operations.</p>
            </div>
          </div>

          <p className="story-tagline">
            Built from a real campus experience. Designed to make printing better for everyone.
          </p>

          <div className="shop-cta">
            <div>
              <h3>Own a Print Shop?</h3>
              <p>
                Discover how Sprinto can simplify your printing operations and make order management
                easier.
              </p>
            </div>
            <button className="btn primary" onClick={onExplore}>
              Explore Sprinto <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
