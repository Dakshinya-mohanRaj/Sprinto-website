export default function Brand({ large = false, showText = false, onClick }) {
  return (
    <a
      className={`brand${large ? ' large' : ''}${showText ? ' with-text' : ''}`}
      href="#top"
      onClick={onClick}
      aria-label="Sprinto home"
    >
      <img src="/assets/sprinto-logo.jpg" alt="Sprinto" />
      {showText && <span className="brand-text">sprinto</span>}
    </a>
  );
}
