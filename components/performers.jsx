function Performers() {
  const cast = [
    { initials: 'MA', name: 'Margot Ashby', role: 'Your Tuesday narrator', quote: 'West End belter — 6 years in Six the Musical. Will absolutely make you sing.', tag: 'Mon · Tue · Sat', ph: 'ph-1' },
    { initials: 'KO', name: 'Kwame Osei', role: 'Compere & host', quote: 'Stand-up by night, your tour guide by day. Bring your jokes — he brings better ones.', tag: 'Wed · Thu · Sun', ph: 'ph-2' },
    { initials: 'PR', name: 'Priya Raj', role: 'Lead vocals', quote: 'Royal Academy alum. Knows every note of every song London ever wrote.', tag: 'Fri · Sat', ph: 'ph-3' },
    { initials: 'JM', name: 'Jonny Mead', role: 'Three-piece bandleader', quote: 'Plays the trumpet like he owes it money. Will dedicate a tune to your nan.', tag: 'Every show', ph: 'ph-4' },
  ];
  return (
    <section className="performers section" id="performers">
      <div className="container">
        <div className="performers-head">
          <div>
            <span className="eyebrow">🎭 Meet the cast</span>
            <h2 className="section-title">Real performers. <span className="hl">Real London</span> stories.</h2>
          </div>
          <p className="section-intro">
            Our guides aren't tour guides — they're working actors, musicians, and stand-ups. Every seat is in the front row of a live show that just happens to be moving past Big Ben.
          </p>
        </div>
        <div className="performer-grid">
          {cast.map((p, i) => (
            <article className="performer-card" key={i}>
              <div className="performer-photo">
                <div className={`placeholder ${p.ph}`}></div>
                <div className="ph-pattern"></div>
                <div className="placeholder">{p.initials}</div>
                <span className="ph-tag">{p.tag}</span>
              </div>
              <div className="performer-body">
                <div className="performer-role">{p.role}</div>
                <h3 className="performer-name">{p.name}</h3>
                <p className="performer-quote">{p.quote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Performers = Performers;
