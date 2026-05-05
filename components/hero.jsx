function Hero() {
  return (
    <section className="hero-section">
      <svg className="hero-star" viewBox="0 0 60 60" fill="currentColor" aria-hidden="true">
        <path d="M30 0 L36 24 L60 30 L36 36 L30 60 L24 36 L0 30 L24 24 Z" />
      </svg>
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow-row">
            <span className="eyebrow"><span className="pulse"></span>Now playing in London</span>
            <span style={{color: 'var(--stone-200)'}}>·</span>
            <span className="eyebrow" style={{color: 'var(--royal-blue)'}}>Daily · 11am · 2pm · 5pm</span>
          </div>
          <h1 className="hero-headline">
            The happiest way to discover <span className="hl">London</span>!
          </h1>
          <p className="hero-sub">
            Hop on our pumpkin-orange bus for 90 minutes of stories, songs, and surprise stops — narrated by real West End performers, scored by a live three-piece. Half sightseeing, half theatre. All joy. 🎭
          </p>
          <div className="hero-ctas">
            <button className="btn btn-pri">
              <i data-lucide="ticket"></i> Secure your spot
            </button>
            <button className="btn btn-blue" style={{background: 'transparent', color: 'var(--royal-blue)', border: '2px solid var(--royal-blue)'}}>
              <i data-lucide="play-circle"></i> Watch the show
            </button>
          </div>
          <div className="hero-trust">
            <div className="stars">★★★★★</div>
            <div className="trust-text">
              <strong>4.9</strong> from <strong>2,847</strong> happy passengers · Tripadvisor's #1 London bus tour
            </div>
          </div>
        </div>
        <div className="hero-photo-wrap">
          <div className="hero-photo">
            <span className="hero-photo-tag"><i data-lucide="map-pin"></i>Westminster · Today</span>
          </div>
          <div className="hero-ticket">
            <span className="icon-ring"><i data-lucide="ticket"></i></span>
            <div>
              <div className="lbl">From</div>
              <div className="val">£28 / seat</div>
            </div>
          </div>
          <div className="hero-live">
            <span className="live-dot"></span>
            <div>
              <small>Selling now</small>
              5pm show · 8 seats left
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
