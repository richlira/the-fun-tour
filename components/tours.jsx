function Tours() {
  const tours = [
    {
      img: 'photo',
      badgeLeft: { text: 'Bestseller', cls: 'orange' },
      badgeRight: null,
      time: 'Sat · 5:00 pm · 90 min',
      title: 'The Westminster Songbook',
      desc: 'Big Ben, Parliament, Trafalgar — with a live three-piece scoring every turn of the wheel.',
      price: 32,
      seats: 3,
      scarcityHigh: true,
      pickup: 'Trafalgar Sq.',
    },
    {
      img: 'blue',
      badgeLeft: { text: 'New show', cls: 'cream' },
      badgeRight: null,
      time: 'Fri · 8:30 pm · 75 min',
      title: 'Hidden Soho After Dark',
      desc: 'A cabaret host, neon-lit alleyways, and the stories Soho only tells after the lights go down.',
      price: 28,
      seats: 7,
      scarcityHigh: false,
      pickup: 'Piccadilly',
    },
    {
      img: 'mix',
      badgeLeft: null,
      badgeRight: null,
      time: 'Sun · 11:00 am · 120 min',
      title: 'Songs of the Thames',
      desc: 'Tower Bridge to the South Bank with a live duo and a riverside surprise stop you can\'t book elsewhere.',
      price: 38,
      seats: 12,
      scarcityHigh: false,
      pickup: 'Tower Hill',
    },
  ];
  return (
    <section className="tours section" id="tours">
      <div className="container">
        <div className="tours-head">
          <div>
            <span className="eyebrow"><span className="pulse"></span>Today & this weekend</span>
            <h2 className="section-title">Hop on. <span className="hl">Sing along</span>. See London.</h2>
          </div>
          <button className="btn-link">All tours <i data-lucide="arrow-right"></i></button>
        </div>
        <div className="tour-grid">
          {tours.map((t, i) => (
            <article className="tour-card" key={i}>
              <div className="tour-img">
                {t.img === 'photo' ? (
                  <img src="assets/photography/orange-bus-westminster.png" alt="The Fun Tour bus at Westminster" />
                ) : (
                  <div className={`placeholder ph-${t.img}`}>
                    <div className="ph-stripes"></div>
                    <div className="ph-icon">
                      <i data-lucide={t.img === 'blue' ? 'moon-star' : 'waves'}></i>
                    </div>
                    <span className="ph-label">{t.img === 'blue' ? 'Soho · After dark' : 'Tower Bridge'}</span>
                  </div>
                )}
                <div className="tour-badges">
                  {t.badgeLeft ? <span className={`tour-badge ${t.badgeLeft.cls}`}>{t.badgeLeft.text}</span> : <span></span>}
                  {t.badgeRight ? <span className={`tour-badge ${t.badgeRight.cls}`}>{t.badgeRight.text}</span> : null}
                </div>
              </div>
              <div className="tour-body">
                <div className="tour-meta-time">
                  <i data-lucide="clock"></i>{t.time} · <i data-lucide="map-pin"></i>{t.pickup}
                </div>
                <h3 className="tour-title">{t.title}</h3>
                <p className="tour-desc">{t.desc}</p>
                <span className={`scarcity ${t.scarcityHigh ? 'high' : ''}`}>
                  <i data-lucide="flame"></i>
                  {t.seats <= 3 ? `Only ${t.seats} seats left!` : `${t.seats} seats left`}
                </span>
                <div className="tour-divider"></div>
                <div className="tour-foot">
                  <div className="tour-price-block">
                    <span className="lbl">From</span>
                    <span className="tour-price">£{t.price}<small> /seat</small></span>
                  </div>
                  <button className="btn btn-pri btn-sm" style={{padding: '12px 20px', minHeight: 0, borderRadius: 12, fontSize: 14}}>
                    Secure your spot
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Tours = Tours;
