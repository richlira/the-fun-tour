function Reviews() {
  const reviews = [
    {
      stars: 5,
      quote: "Best 90 minutes of our trip — we're still humming the tunes a week later.",
      name: 'Priya & Tom',
      loc: 'Manchester, UK',
      avatar: 'PT',
      avatarBg: '#1E3A8A',
      source: 'Tripadvisor',
    },
    {
      stars: 5,
      quote: 'Felt like a private West End show on wheels. Our guide had us in stitches.',
      name: 'Lena Bauer',
      loc: 'Berlin, Germany',
      avatar: 'LB',
      avatarBg: '#F26C1F',
      source: 'Google',
    },
    {
      stars: 5,
      quote: "I've lived in London 20 years and learned five things I never knew. 🇬🇧",
      name: 'Jamal Okafor',
      loc: 'Hackney, London',
      avatar: 'JO',
      avatarBg: '#2A4FAA',
      source: 'GetYourGuide',
    },
  ];
  return (
    <section className="reviews section" id="stories">
      <div className="container">
        <div className="reviews-head">
          <div>
            <span className="eyebrow">🎟️ Why people keep coming back</span>
            <h2 className="section-title">A tour you'll <span className="hl">talk about</span> — for years.</h2>
          </div>
          <div className="review-stat">
            <div className="big">4.9 <span className="star">★</span></div>
            <div className="sub"><strong>2,847 reviews</strong> across Tripadvisor, Google & GetYourGuide</div>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((r, i) => (
            <article className="review-card" key={i}>
              <div className="review-stars">★★★★★</div>
              <p className="review-quote">"{r.quote}"</p>
              <div className="review-meta">
                <span className="review-avatar" style={{background: i === 1 ? 'rgba(255,255,255,0.25)' : r.avatarBg}}>{r.avatar}</span>
                <div className="review-meta-text">
                  <span className="review-meta-name">{r.name}</span>
                  <span className="review-meta-loc">{r.loc}</span>
                </div>
              </div>
              <div className="review-source">
                <i data-lucide="check-circle-2"></i> Verified · {r.source}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Reviews = Reviews;
