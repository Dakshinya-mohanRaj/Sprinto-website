import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { liveSite, workflowSteps } from '../data/content';

const statusRows = [
  { label: 'Order placed', detail: 'Payment confirmed', state: 'done' },
  { label: 'Printing in progress', detail: 'Your files are being prepared', state: 'active' },
  { label: 'Ready for pickup', detail: 'Collect at your chosen location', state: 'upcoming' },
];

export default function Workflow({ onExpand }) {
  const [active, setActive] = useState(0);

  const step = workflowSteps[active];
  const Icon = step.icon;
  const currentImage = step.images[0];
  const isFirst = active === 0;
  const isLast = active === workflowSteps.length - 1;

  return (
    <section className="section workflow-section" id="how">
      <Reveal className="section-head wrap">
        <div>
          <div className="eyebrow">The journey</div>
          <h2>
            Five simple steps. <em>One less thing to worry about.</em>
          </h2>
        </div>
        <p>
          We designed the experience to take you from a document on your device to a print in your
          hand — with clarity at every step.
        </p>
      </Reveal>

      <Reveal className="wrap" delay={100}>
        <div className="workflow-shell">
          <div className="step-rail" role="tablist" aria-label="Sprinto workflow steps">
            {workflowSteps.map((item, index) => {
              const StepIcon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`step-tab${active === index ? ' selected' : ''}`}
                  role="tab"
                  aria-selected={active === index}
                  aria-controls="workflow-panel"
                  onClick={() => setActive(index)}
                >
                  <span className="step-number">{item.number}</span>
                  <span className="step-tab-icon">
                    <StepIcon size={16} />
                  </span>
                  <span className="step-tab-text">
                    <b>{item.title}</b>
                    <small>{item.tag}</small>
                  </span>
                  <ArrowRight size={17} className="step-chevron" />
                </button>
              );
            })}
          </div>

          <div className="step-stage" id="workflow-panel" role="tabpanel">
            <div className="step-detail" key={`${step.id}-copy`}>
              <div className="detail-top">
                <span className="detail-label">
                  Step {step.number} / 0{workflowSteps.length}
                </span>
                <span className="detail-icon">
                  <Icon size={20} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul>
                {step.points.map((point) => (
                  <li key={point}>
                    <span>
                      <Check size={13} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="step-outcome">
                <Check size={15} /> {step.outcome}
              </div>
              <div className="step-progress" aria-hidden="true">
                <span style={{ width: `${((active + 1) / workflowSteps.length) * 100}%` }} />
              </div>
              <div className="detail-bottom">
                {currentImage ? (
                  <button className="small-link" onClick={() => onExpand(currentImage)}>
                    View screen <ArrowUpRight size={15} />
                  </button>
                ) : (
                  <a className="small-link" href={liveSite} target="_blank" rel="noreferrer">
                    Open live site <ArrowUpRight size={15} />
                  </a>
                )}
                <div className="step-arrows">
                  <button
                    onClick={() => setActive((current) => Math.max(0, current - 1))}
                    disabled={isFirst}
                    aria-label="Previous step"
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <button
                    onClick={() =>
                      setActive((current) => Math.min(workflowSteps.length - 1, current + 1))
                    }
                    disabled={isLast}
                    aria-label="Next step"
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>

            <div className="step-visual" key={`${step.id}-visual`}>
              {currentImage ? (
                <figure className="screen-figure">
                  <button
                    className="screen-frame"
                    onClick={() => onExpand(currentImage)}
                    aria-label={`Expand ${currentImage.label}`}
                  >
                    <img src={currentImage.src} alt={currentImage.label} />
                    <span className="screen-expand">
                      <ArrowUpRight size={15} /> Expand
                    </span>
                  </button>
                  <figcaption className="screen-caption">{currentImage.label}</figcaption>
                </figure>
              ) : (
                <div className="status-visual">
                  <div className="status-head">
                    <span className="mini-icon purple">
                      <Clock3 size={17} />
                    </span>
                    <div>
                      <b>Order status</b>
                      <small>Illustration of the tracking view</small>
                    </div>
                  </div>
                  <div className="status-list">
                    {statusRows.map((row) => (
                      <div className={`status-row ${row.state}`} key={row.label}>
                        <span className="status-marker">
                          {row.state === 'done' ? <Check size={14} /> : <span />}
                        </span>
                        <span>
                          <b>{row.label}</b>
                          <small>{row.detail}</small>
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="status-footer">
                    <MapPin size={16} /> Collect from your selected campus pickup point
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
