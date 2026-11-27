import { ArrowDown, ArrowRight, Check, FileText, Play, Printer, ShieldCheck, Upload } from 'lucide-react';
import Reveal from './Reveal';
import { liveSite } from '../data/content';

export default function Hero({ goTo }) {
  return (
    <section className="hero wrap">
      <Reveal className="hero-copy">
        <div className="eyebrow">
          <span className="pulse" /> Campus printing, reimagined
        </div>
        <h1>
          Your notes. <em>Your way.</em> Printed on campus.
        </h1>
        <p className="hero-lead">
          From upload to pickup, Sprinto makes getting your documents printed feel effortless. No
          print-shop hunt. No complicated process.
        </p>
        <div className="hero-actions">
          <button className="btn primary" onClick={() => goTo('how')}>
            Explore how it works <ArrowRight size={17} />
          </button>
          <a className="text-link" href={liveSite} target="_blank" rel="noreferrer">
            <span className="play">
              <Play size={11} fill="currentColor" />
            </span>
            Visit the live website
          </a>
        </div>
        <div className="hero-proof">
          <div className="proof-icon">
            <ShieldCheck size={18} />
          </div>
          <span>
            <b>Simple. Secure. Student-friendly.</b>
            <small>Everything you need, in one flow.</small>
          </span>
        </div>
      </Reveal>

      <Reveal className="hero-visual" delay={120}>
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="floating-note note-top">
          <span className="mini-icon purple">
            <Upload size={16} />
          </span>
          <span>
            <b>Files uploaded</b>
            <small>Ready for print</small>
          </span>
          <Check size={17} className="green" />
        </div>
        <div className="device">
          <div className="device-top">
            <span />
            <span />
            <span />
            <small>SPRINTO / ORDER</small>
          </div>
          <div className="device-body">
            <div className="device-heading">
              <span>Upload Documents</span>
              <span className="step-count">01 / 05</span>
            </div>
            <div className="upload-demo">
              <div className="upload-symbol">
                <Upload size={25} />
              </div>
              <b>Drop your files here</b>
              <small>PDF, JPG, PNG · Up to 10 files</small>
              <span className="browse-pill">Browse files</span>
            </div>
            <div className="file-demo">
              <span className="file-icon">
                <FileText size={18} />
              </span>
              <span>
                <b>Semester-notes.pdf</b>
                <small>2.4 MB · PDF</small>
              </span>
              <Check size={17} className="green" />
            </div>
            <div className="demo-button">
              Continue <ArrowRight size={15} />
            </div>
          </div>
        </div>
        <div className="floating-note note-bottom">
          <span className="mini-icon green-bg">
            <Printer size={16} />
          </span>
          <span>
            <b>Ready when you are</b>
            <small>Pick up on campus</small>
          </span>
        </div>
        <div className="sparkle s1">✳</div>
        <div className="sparkle s2">✦</div>
      </Reveal>

      <button className="hero-scroll" onClick={() => goTo('how')}>
        <span>Scroll to discover</span>
        <ArrowDown size={15} />
      </button>
    </section>
  );
}
