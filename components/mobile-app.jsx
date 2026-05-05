function MNav() {
  return (
    <nav className="m-nav">
      <a className="m-wordmark" href="#">
        <span className="m-bus-mark"><i data-lucide="bus"></i></span>
        TheFunTour<span className="dot">.</span>com
      </a>
      <div className="m-nav-right">
        <button className="m-icon-btn" aria-label="Menu"><i data-lucide="menu"></i></button>
      </div>
    </nav>
  );
}

function MHero() {
  return (
    <section className="m-hero">
      <div className="m-hero-eyebrow-row">
        <span className="m-eyebrow"><span className="pulse"></span>Now playing</span>
        <span className="sep">·</span>
        <span className="m-eyebrow alt">Daily · 11am · 2pm · 5pm</span>
      </div>
      <h1 className="m-hero-headline">
        The happiest way to discover <span className="hl">London</span>!
      </h1>
      <p className="m-hero-sub">
        Hop on our pumpkin-orange bus for 90 minutes of stories, songs, and surprise stops — narrated by real West End performers, scored live. 🎭
      </p>
      <div className="m-hero-photo-wrap">
        <div className="m-hero-photo">
          <span className="m-hero-photo-tag"><i data-lucide="map-pin"></i>Westminster · Today</span>
        </div>
        <div className="m-hero-ticket">
          <span className="icon-ring"><i data-lucide="ticket"></i></span>
          <div>
            <div className="lbl">From</div>
            <div className="val">£28 / seat</div>
          </div>
        </div>
      </div>
      <div className="m-hero-trust">
        <div className="stars">★★★★★</div>
        <div className="trust-text">
          <strong>4.9</strong> from <strong>2,847</strong> happy passengers
        </div>
      </div>
    </section>
  );
}

function MMarquee() {
  const items = [
    { text: 'Live Performers', accent: false },
    { text: 'Three-piece band', accent: true },
    { text: 'Surprise stops', accent: false },
    { text: 'Open-top views', accent: true },
    { text: '90 minutes of joy', accent: false },
    { text: 'Sing along', accent: true },
  ];
  const loop = [...items, ...items];
  return (
    <div className="m-marquee" aria-hidden="true">
      <div className="m-marquee-track">
        {loop.map((it, i) => (
          <span key={i} className="m-marquee-item">
            <span className="dot"></span>
            <span className={it.accent ? 'accent' : ''}>{it.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function MPerformers() {
  const cast = [
    { initials: 'MA', name: 'Margot Ashby', role: 'Tuesday narrator', quote: 'West End belter — 6 years in Six the Musical. Will make you sing.', tag: 'Mon · Tue · Sat', ph: 'ph-1' },
    { initials: 'KO', name: 'Kwame Osei', role: 'Compere & host', quote: 'Stand-up by night, your tour guide by day. Bring your jokes.', tag: 'Wed · Thu · Sun', ph: 'ph-2' },
    { initials: 'PR', name: 'Priya Raj', role: 'Lead vocals', quote: 'Royal Academy alum. Knows every London song ever written.', tag: 'Fri · Sat', ph: 'ph-3' },
    { initials: 'JM', name: 'Jonny Mead', role: 'Bandleader', quote: 'Plays trumpet like he owes it money. Will dedicate a tune to your nan.', tag: 'Every show', ph: 'ph-4' },
  ];
  return (
    <section className="m-section m-performers" id="performers">
      <div className="m-section-head">
        <div className="m-section-eyebrow"><span className="m-eyebrow">🎭 Meet the cast</span></div>
        <h2 className="m-section-title">Real performers. <span className="hl">Real London</span> stories.</h2>
        <p className="m-section-intro">Our guides are working actors, musicians, and stand-ups. Every seat is the front row of a live show.</p>
      </div>
      <div className="m-performer-scroll">
        {cast.map((p, i) => (
          <article className="m-performer-card" key={i}>
            <div className="m-performer-photo">
              <div className={`placeholder ${p.ph}`}></div>
              <div className="ph-pattern"></div>
              <div className="placeholder">{p.initials}</div>
              <span className="ph-tag">{p.tag}</span>
            </div>
            <div className="m-performer-body">
              <div className="m-performer-role">{p.role}</div>
              <h3 className="m-performer-name">{p.name}</h3>
              <p className="m-performer-quote">{p.quote}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="m-scroll-hint"><i data-lucide="arrow-right"></i>Swipe for more</div>
    </section>
  );
}

function MTours() {
  const tours = [
    { img: 'photo', badge: { text: 'Bestseller', cls: 'orange' }, time: 'Sat · 5pm · 90 min', pickup: 'Trafalgar Sq.', title: 'The Westminster Songbook', desc: 'Big Ben, Parliament, Trafalgar — with a live three-piece scoring every turn.', price: 32, seats: 3, scarcityHigh: true },
    { img: 'blue', badge: { text: 'New show', cls: 'cream' }, time: 'Fri · 8:30pm · 75 min', pickup: 'Piccadilly', title: 'Hidden Soho After Dark', desc: 'A cabaret host, neon-lit alleyways, and stories Soho only tells after dark.', price: 28, seats: 7, scarcityHigh: false },
    { img: 'mix', badge: null, time: 'Sun · 11am · 120 min', pickup: 'Tower Hill', title: 'Songs of the Thames', desc: 'Tower Bridge to South Bank with a live duo and a riverside surprise stop.', price: 38, seats: 12, scarcityHigh: false },
  ];
  return (
    <section className="m-section m-tours" id="tours">
      <div className="m-section-head">
        <div className="m-section-eyebrow"><span className="m-eyebrow"><span className="pulse"></span>Today & this weekend</span></div>
        <h2 className="m-section-title">Hop on. <span className="hl">Sing along</span>. See London.</h2>
      </div>
      <div className="m-tour-list">
        {tours.map((t, i) => (
          <article className="m-tour-card" key={i}>
            <div className="m-tour-img">
              {t.img === 'photo' ? (
                <img src="assets/photography/orange-bus-westminster.png" alt="The Fun Tour bus" />
              ) : (
                <div className={`placeholder ph-${t.img}`}>
                  <div className="ph-stripes"></div>
                  <div className="ph-icon"><i data-lucide={t.img === 'blue' ? 'moon-star' : 'waves'}></i></div>
                  <span className="ph-label">{t.img === 'blue' ? 'Soho · After dark' : 'Tower Bridge'}</span>
                </div>
              )}
              {t.badge ? (
                <div className="m-tour-badges">
                  <span className={`m-tour-badge ${t.badge.cls}`}>{t.badge.text}</span>
                </div>
              ) : null}
            </div>
            <div className="m-tour-body">
              <div className="m-tour-meta-time">
                <i data-lucide="clock"></i>{t.time} · <i data-lucide="map-pin"></i>{t.pickup}
              </div>
              <h3 className="m-tour-title">{t.title}</h3>
              <p className="m-tour-desc">{t.desc}</p>
              <span className={`m-scarcity ${t.scarcityHigh ? 'high' : ''}`}>
                <i data-lucide="flame"></i>
                {t.seats <= 3 ? `Only ${t.seats} seats left!` : `${t.seats} seats left`}
              </span>
              <div className="m-tour-divider"></div>
              <div className="m-tour-foot">
                <div className="m-tour-price-block">
                  <span className="lbl">From</span>
                  <span className="m-tour-price">£{t.price}<small>/seat</small></span>
                </div>
                <button className="m-btn m-btn-pri">Secure spot</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function MReviews() {
  const reviews = [
    { quote: "Best 90 minutes of our trip — we're still humming the tunes a week later.", name: 'Priya & Tom', loc: 'Manchester, UK', avatar: 'PT', avatarBg: '#1E3A8A', source: 'Tripadvisor', cls: '' },
    { quote: 'Felt like a private West End show on wheels. Our guide had us in stitches.', name: 'Lena Bauer', loc: 'Berlin, Germany', avatar: 'LB', avatarBg: 'rgba(255,255,255,0.25)', source: 'Google', cls: 'orange' },
    { quote: "I've lived in London 20 years and learned five things I never knew. 🇬🇧", name: 'Jamal Okafor', loc: 'Hackney, London', avatar: 'JO', avatarBg: '#2A4FAA', source: 'GetYourGuide', cls: '' },
  ];
  return (
    <section className="m-section m-reviews" id="stories">
      <div className="m-section-head">
        <div className="m-section-eyebrow"><span className="m-eyebrow">🎟️ Why people keep coming back</span></div>
        <h2 className="m-section-title">A tour you'll <span className="hl">talk about</span>.</h2>
      </div>
      <div className="m-review-stat">
        <div className="big">4.9 <span className="star">★</span></div>
        <div className="sub"><strong>2,847 reviews</strong> across Tripadvisor, Google &amp; GetYourGuide</div>
      </div>
      <div className="m-review-list">
        {reviews.map((r, i) => (
          <article className={`m-review-card ${r.cls}`} key={i}>
            <div className="m-review-stars">★★★★★</div>
            <p className="m-review-quote">"{r.quote}"</p>
            <div className="m-review-meta">
              <span className="m-review-avatar" style={{background: r.avatarBg}}>{r.avatar}</span>
              <div className="m-review-meta-text">
                <span className="m-review-meta-name">{r.name}</span>
                <span className="m-review-meta-loc">{r.loc}</span>
              </div>
            </div>
            <div className="m-review-source"><i data-lucide="check-circle-2"></i>Verified · {r.source}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function MFooter() {
  return (
    <footer className="m-footer" id="contact">
      <div className="m-footer-cta">
        <h2 className="m-footer-cta-title">Ready to hop on? Your seat's waiting. 🚌</h2>
        <p className="m-footer-cta-sub">Book in under 60 seconds. Free cancellation up to 24h before.</p>
        <div className="m-footer-cta-actions">
          <button className="m-btn m-btn-on-orange m-btn-block">
            <i data-lucide="ticket"></i> Secure your spot
          </button>
          <button className="m-btn m-btn-on-orange-ghost m-btn-block">
            <i data-lucide="gift"></i> Send as a gift
          </button>
        </div>
      </div>
      <div className="m-footer-brand">
        <div className="m-footer-wordmark">
          <span className="m-bus-mark"><i data-lucide="bus"></i></span>
          TheFunTour<span className="dot">.</span>com
        </div>
        <p className="m-footer-tagline">The happiest way to discover London.</p>
        <div className="m-footer-socials">
          <a href="#" aria-label="Instagram"><i data-lucide="instagram"></i></a>
          <a href="#" aria-label="TikTok"><i data-lucide="music"></i></a>
          <a href="#" aria-label="YouTube"><i data-lucide="youtube"></i></a>
          <a href="#" aria-label="Facebook"><i data-lucide="facebook"></i></a>
        </div>
      </div>
      <div className="m-footer-cols">
        <div>
          <div className="m-footer-h">Tours</div>
          <a href="#">Westminster Songbook</a>
          <a href="#">Hidden Soho</a>
          <a href="#">Songs of the Thames</a>
        </div>
        <div>
          <div className="m-footer-h">Visit</div>
          <a href="#">Pickup points</a>
          <a href="#">Group bookings</a>
          <a href="#">Gift vouchers</a>
        </div>
        <div>
          <div className="m-footer-h">Help</div>
          <a href="#">FAQs</a>
          <a href="#">Contact us</a>
          <a href="#">Cancellation</a>
        </div>
        <div>
          <div className="m-footer-h">About</div>
          <a href="#">Our story</a>
          <a href="#">Press</a>
          <a href="#">Careers</a>
        </div>
      </div>
      <div className="m-footer-bot">
        <span className="emoji-row">🚌 🎭 🇬🇧 ✨</span>
        <span>© 2026 The Fun Tour Ltd · London</span>
      </div>
    </footer>
  );
}

function MStickyCTA() {
  return (
    <div className="m-sticky-cta">
      <div className="m-sticky-info">
        <span className="lbl">From</span>
        <span className="val">£28 <small>/seat · 8 seats left today</small></span>
      </div>
      <button className="m-btn m-btn-pri">
        <i data-lucide="ticket"></i> Secure spot
      </button>
    </div>
  );
}

function MobileApp() {
  React.useEffect(() => {
    const refresh = () => window.lucide && window.lucide.createIcons();
    refresh();
    const t = setTimeout(refresh, 100);
    return () => clearTimeout(t);
  });
  return (
    <div className="m-shell" data-screen-label="Mobile homepage">
      <MNav />
      <MHero />
      <MMarquee />
      <MPerformers />
      <MTours />
      <MReviews />
      <MFooter />
      <MStickyCTA />
    </div>
  );
}
window.MobileApp = MobileApp;
