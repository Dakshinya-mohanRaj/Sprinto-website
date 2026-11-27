import { ExternalLink } from 'lucide-react';
import Reveal from './Reveal';
import { liveSite } from '../data/content';

export default function Closing() {
  return (
    <section className="closing wrap">
      <Reveal className="closing-card">
        <div className="closing-deco">✳</div>
        <div className="eyebrow">Ready when you are</div>
        <h2>
          That assignment is <em>one click closer.</em>
        </h2>
        <p>See the real Sprinto ordering experience for yourself.</p>
        <a className="btn dark" href={liveSite} target="_blank" rel="noreferrer">
          Open Sprinto <ExternalLink size={16} />
        </a>
        <span className="closing-foot">Upload · Print · Pick up</span>
      </Reveal>
    </section>
  );
}
