function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="wordmark" href="#">
          <span className="bus-mark"><i data-lucide="bus"></i></span>
          TheFunTour<span className="dot">.</span>com
        </a>
        <div className="nav-links">
          <a href="#tours">Tours</a>
          <a href="#performers">Performers</a>
          <a href="#stories">Reviews</a>
          <a href="#contact">Group bookings</a>
        </div>
        <div className="nav-right">
          <a className="nav-phone" href="tel:+442071234567">
            <i data-lucide="phone"></i> 020 7123 4567
          </a>
          <button className="btn btn-pri btn-sm">Secure your spot</button>
        </div>
      </div>
    </nav>
  );
}
window.Nav = Nav;
