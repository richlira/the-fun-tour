function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-cta">
          <div>
            <h2 className="footer-cta-title">Ready to hop on?<br/>Your seat is waiting. 🚌</h2>
            <p className="footer-cta-sub">Book in under 60 seconds. Free cancellation up to 24h before your show.</p>
          </div>
          <div className="footer-cta-actions">
            <button className="btn btn-on-orange">
              <i data-lucide="ticket"></i> Secure your spot
            </button>
            <button className="btn btn-on-orange-ghost">
              <i data-lucide="gift"></i> Send as a gift
            </button>
          </div>
        </div>
        <div className="footer-cols">
          <div className="footer-brand">
            <div className="footer-wordmark">
              <span className="bus-mark"><i data-lucide="bus"></i></span>
              TheFunTour<span className="dot">.</span>com
            </div>
            <p className="footer-tagline">The happiest way to discover London.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram"><i data-lucide="instagram"></i></a>
              <a href="#" aria-label="TikTok"><i data-lucide="music"></i></a>
              <a href="#" aria-label="YouTube"><i data-lucide="youtube"></i></a>
              <a href="#" aria-label="Facebook"><i data-lucide="facebook"></i></a>
            </div>
          </div>
          <div>
            <div className="footer-h">Tours</div>
            <a href="#">Westminster Songbook</a>
            <a href="#">Hidden Soho After Dark</a>
            <a href="#">Songs of the Thames</a>
            <a href="#">Private hires</a>
          </div>
          <div>
            <div className="footer-h">Visit</div>
            <a href="#">Pickup points</a>
            <a href="#">Group bookings</a>
            <a href="#">Gift vouchers</a>
            <a href="#">Accessibility</a>
          </div>
          <div>
            <div className="footer-h">Help</div>
            <a href="#">FAQs</a>
            <a href="#">Contact us</a>
            <a href="#">Cancellation</a>
            <a href="#">Press</a>
          </div>
        </div>
        <div className="footer-bot">
          <span>© 2026 The Fun Tour Ltd · 12 Charing Cross, London WC2N 5DU</span>
          <span className="emoji-row">🚌 🎭 🇬🇧 ✨</span>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
