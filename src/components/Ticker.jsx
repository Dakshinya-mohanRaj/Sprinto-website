const tickerItems = ['Upload', 'Customize', 'Review & pay', 'Pick up', 'Track'];

export default function Ticker() {
  return (
    <div className="ticker" aria-label="Sprinto workflow">
      <div className="ticker-inner">
        {[0, 1].map((group) => (
          <div className="ticker-group" key={group} aria-hidden={group === 1}>
            {tickerItems.map((item) => (
              <span key={`${group}-${item}`}>
                {item} <i>✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
