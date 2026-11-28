import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CreditCard, FileText, MapPin, Palette, Printer, Settings2, ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';
import { demoPricing, sampleDocuments } from '../data/content';

const steps = [
  { id: 'document', label: 'Choose PDF' },
  { id: 'settings', label: 'Print settings' },
  { id: 'summary', label: 'Order summary' },
  { id: 'checkout', label: 'Demo checkout' },
];

const printTypes = [
  { id: 'bw', label: 'Black & White' },
  { id: 'colour', label: 'Colour Print' },
];

const pickupLocations = [
  { id: 'shop1', label: 'Xerox Shop 1' },
  { id: 'shop2', label: 'Xerox Shop 2' },
];

const money = (value) => `₹${value}`;

function RadioChoice({ name, value, label, checked, onChange }) {
  const id = `${name}-${value}`;

  return (
    <label className={checked ? 'radio-option selected' : 'radio-option'} htmlFor={id}>
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <span className="radio-label">{label}</span>
    </label>
  );
}

export default function StudentExperience() {
  const [step, setStep] = useState(0);
  const [documentId, setDocumentId] = useState(null);
  const [printType, setPrintType] = useState('bw');
  const [copies, setCopies] = useState(1);
  const [sides, setSides] = useState('single');
  const [orientation, setOrientation] = useState('portrait');
  const [pickupLocation, setPickupLocation] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const document = sampleDocuments.find((item) => item.id === documentId);
  const printTypeLabel = printTypes.find((item) => item.id === printType)?.label;
  const pickupLabel = pickupLocations.find((item) => item.id === pickupLocation)?.label || 'Not selected';
  const perCopy =
    (sides === 'double' ? demoPricing.double : demoPricing.single) +
    (orientation === 'landscape' ? demoPricing.landscape : 0);
  const total = perCopy * copies;
  const completedStep = confirmed ? steps.length : step;

  const resetDemo = () => {
    setStep(0);
    setDocumentId(null);
    setPrintType('bw');
    setCopies(1);
    setSides('single');
    setOrientation('portrait');
    setPickupLocation(null);
    setConfirmed(false);
  };

  return (
    <div className="demo-shell student-demo">
      <div className="demo-topline">
        <span className="demo-badge">DEMO</span>
        <span>Predefined sample PDFs only · no file picker</span>
      </div>

      <ol className="demo-steps" aria-label="Student demo steps">
        {steps.map((item, index) => (
          <li
            key={item.id}
            className={index === step && !confirmed ? 'active' : index < completedStep ? 'done' : ''}
            aria-current={index === step && !confirmed ? 'step' : undefined}
          >
            <span>{index < completedStep ? <Check size={13} /> : index + 1}</span>
            <b>{item.label}</b>
          </li>
        ))}
      </ol>

      {confirmed ? (
        <Reveal className="confirmation-card">
          <span className="confirm-icon"><Check size={26} /></span>
          <div className="eyebrow">Demo complete</div>
          <h3>Order confirmation</h3>
          <p>
            Your simulated order for <b>{document.name}</b> is ready for pickup in this demo flow.
          </p>
          <div className="confirmation-grid">
            <div><small>Demo reference</small><b>SP-DEMO-CONFIRMED</b></div>
            <div><small>Simulated total</small><b>{money(total)}</b></div>
            <div><small>Copies</small><b>{copies}</b></div>
          </div>
          <p className="demo-note">No real payment was made and no real order was created.</p>
          <button className="btn primary" onClick={resetDemo}>Run another demo <ArrowRight size={16} /></button>
        </Reveal>
      ) : (
        <div className="demo-stage" key={steps[step].id}>
          {step === 0 && (
            <div className="document-step">
              <div className="demo-heading">
                <div>
                  <div className="eyebrow">Step 01</div>
                  <h3>Select a sample PDF</h3>
                </div>
                <p>Choose one of the documents included with this demo.</p>
              </div>
              <div className="pdf-grid">
                {sampleDocuments.map((item) => (
                  <article className="pdf-card" key={item.id}>
                    <div className="pdf-preview" aria-hidden="true">
                      <div className="preview-sheet">
                        <span className="sheet-line long" />
                        <span className="sheet-line" />
                        <span className="sheet-line" />
                        <span className="sheet-line short" />
                      </div>
                    </div>
                    <div className="pdf-meta">
                      <span className="pdf-badge"><FileText size={11} /> PDF</span>
                      <span>{item.size} · {item.pages} pages</span>
                    </div>
                    <h4>{item.name}</h4>
                    <p>{item.detail}</p>
                    <div className="pdf-actions">
                      <a href={item.file} target="_blank" rel="noreferrer">Preview</a>
                      <button
                        className="mini-primary"
                        onClick={() => {
                          setDocumentId(item.id);
                          setStep(1);
                        }}
                      >
                        Select <ArrowRight size={14} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="settings-step">
              <div className="demo-heading">
                <div>
                  <div className="eyebrow">Step 02</div>
                  <h3>Select printing options</h3>
                </div>
                <p>Choose your preferences for this sample print.</p>
              </div>
              <div className="settings-layout">
                <div className="settings-card">
                  <div className="setting-block">
                    <span className="setting-label"><Palette size={15} /> Print type</span>
                    <div className="radio-row" role="radiogroup" aria-label="Print type">
                      {printTypes.map((item) => (
                        <RadioChoice
                          key={item.id}
                          name="print-type"
                          value={item.id}
                          label={item.label}
                          checked={printType === item.id}
                          onChange={setPrintType}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="setting-block">
                    <span className="setting-label"><Printer size={15} /> Number of copies</span>
                    <div className="counter">
                      <button
                        onClick={() => setCopies((value) => Math.max(1, value - 1))}
                        disabled={copies === 1}
                        aria-label="Decrease copies"
                      >
                        −
                      </button>
                      <output aria-live="polite">{copies}</output>
                      <button
                        onClick={() => setCopies((value) => Math.min(5, value + 1))}
                        disabled={copies === 5}
                        aria-label="Increase copies"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="setting-block">
                    <span className="setting-label"><Settings2 size={15} /> Print sides</span>
                    <div className="radio-row" role="radiogroup" aria-label="Print sides">
                      <RadioChoice
                        name="print-sides"
                        value="single"
                        label="Single-sided"
                        checked={sides === 'single'}
                        onChange={setSides}
                      />
                      <RadioChoice
                        name="print-sides"
                        value="double"
                        label="Double-sided"
                        checked={sides === 'double'}
                        onChange={setSides}
                      />
                    </div>
                  </div>

                  <div className="setting-block">
                    <span className="setting-label"><FileText size={15} /> Page orientation</span>
                    <div className="radio-row" role="radiogroup" aria-label="Page orientation">
                      <RadioChoice
                        name="page-orientation"
                        value="portrait"
                        label="Portrait"
                        checked={orientation === 'portrait'}
                        onChange={setOrientation}
                      />
                      <RadioChoice
                        name="page-orientation"
                        value="landscape"
                        label="Landscape"
                        checked={orientation === 'landscape'}
                        onChange={setOrientation}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="summary-step">
              <div className="demo-heading">
                <div>
                  <div className="eyebrow">Step 03</div>
                  <h3>Review your order</h3>
                </div>
                <p>Choose a pickup location and check the selections.</p>
              </div>

              <div className="pickup-section">
                <div className="pickup-heading">
                  <span className="setting-label"><MapPin size={15} /> Select Pickup Location</span>
                  <p>Choose where this demo order will be collected.</p>
                </div>
                <div className="pickup-options" role="group" aria-label="Select pickup location">
                  {pickupLocations.map((item) => (
                    <button
                      key={item.id}
                      className={pickupLocation === item.id ? 'pickup-option selected' : 'pickup-option'}
                      aria-pressed={pickupLocation === item.id}
                      onClick={() => setPickupLocation(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {!pickupLocation && <p className="pickup-hint">Select a pickup location to continue.</p>}
              </div>

              <div className="order-summary-card">
                <div className="summary-header">
                  <span className="mini-icon purple"><CreditCard size={17} /></span>
                  <div><b>Order summary</b><small>Illustrative demo pricing</small></div>
                  <span className="demo-badge subtle">DEMO</span>
                </div>
                <dl className="summary-list">
                  <div><dt>Sample PDF</dt><dd>{document.name}</dd></div>
                  <div><dt>Pickup location</dt><dd>{pickupLabel}</dd></div>
                  <div><dt>Print type</dt><dd>{printTypeLabel}</dd></div>
                  <div><dt>Number of copies</dt><dd>{copies}</dd></div>
                  <div><dt>Print sides</dt><dd>{sides === 'double' ? 'Double-sided' : 'Single-sided'}</dd></div>
                  <div><dt>Page orientation</dt><dd>{orientation === 'portrait' ? 'Portrait' : 'Landscape'}</dd></div>
                  <div><dt>Sample price per copy</dt><dd>{money(perCopy)}</dd></div>
                </dl>
                <div className="summary-total large"><span>Total estimated amount</span><b>{money(total)}</b></div>
                <p className="demo-note">Pricing is illustrative and is not a real quotation or payment request.</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="checkout-step">
              <div className="demo-heading">
                <div>
                  <div className="eyebrow">Step 04</div>
                  <h3>Demo checkout</h3>
                </div>
                <p>Experience the final step without entering any payment details.</p>
              </div>
              <div className="checkout-card">
                <div className="checkout-head">
                  <span className="demo-badge">DEMO CHECKOUT</span>
                  <ShieldCheck size={20} />
                </div>
                <h4>Demo payment </h4>
                <p>
                  This screen represents the checkout step in the student journey. It does not
                  collect card, UPI, or personal payment information.
                </p>
                <div className="checkout-total">
                  <span>Amount to simulate</span>
                  <b aria-live="polite">{money(total)}</b>
                </div>
                <button className="btn primary" onClick={() => setConfirmed(true)}>
                  Pay {money(total)} — simulated <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          <div className="demo-actions">
            <button
              className="btn ghost"
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              disabled={step === 0}
            >
              <ArrowLeft size={16} /> Back
            </button>
            {step > 0 && step < 3 && (
              <button
                className="btn primary"
                onClick={() => setStep((value) => value + 1)}
                disabled={step === 2 && !pickupLocation}
              >
                Continue <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
