import { ArrowUpRight } from 'lucide-react';
import Brand from './Brand';
import Reveal from './Reveal';
import { liveSite } from '../data/content';

export default function About() {
  return (
    <section className="about-strip" id="about">
      <Reveal className="wrap about-inner">
        <Brand large />
        <div>
          <div className="eyebrow">The idea</div>
          <h2>
            Printing should fit into <em>student life.</em>
          </h2>
        </div>
        <p>
          Sprinto is a campus printing service designed for students, by students. Its goal is to
          make printing more convenient, affordable and accessible right from campus.
        </p>
        <a className="round-arrow" href={liveSite} target="_blank" rel="noreferrer" aria-label="Open Sprinto">
          <ArrowUpRight size={24} />
        </a>
      </Reveal>
    </section>
  );
}
