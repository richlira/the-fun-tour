function Marquee() {
  const items = [
    { text: 'Live Performers', accent: false },
    { text: 'Three-piece band', accent: true },
    { text: 'Surprise stops', accent: false },
    { text: 'Open-top views', accent: true },
    { text: '90 minutes of joy', accent: false },
    { text: 'Daily · Rain or shine', accent: true },
    { text: 'No tour like it', accent: false },
    { text: 'Sing along', accent: true },
  ];
  // double for seamless loop
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((it, i) => (
          <span key={i} className="marquee-item">
            <span className="dot"></span>
            <span className={it.accent ? 'accent' : ''}>{it.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
window.Marquee = Marquee;
