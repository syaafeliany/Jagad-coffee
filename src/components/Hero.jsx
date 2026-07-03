import './hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="eyebrow">Not just a coffee</span>
          <h1>
            Origin<br />Coffee
          </h1>
          <p>
            Discover the authentic taste of Indonesia with our premium coffee, sourced directly
            from the finest plantations across the archipelago. Each cup tells a story of rich
            tradition, sustainable farming, and unparalleled flavor.
          </p>
          <a href="#menu" className="btn btn-primary">
            Order now
          </a>
        </div>

        <div className="hero-visual">
          <div className="steam" aria-hidden="true">
            <svg viewBox="0 0 120 160" fill="none">
              <path className="steam-path steam-1" d="M20 150 C 40 120, 0 100, 20 70 C 40 40, 0 30, 20 5" />
              <path className="steam-path steam-2" d="M60 150 C 80 120, 40 100, 60 70 C 80 40, 40 30, 60 5" />
              <path className="steam-path steam-3" d="M100 150 C 120 120, 80 100, 100 70 C 120 40, 80 30, 100 5" />
            </svg>
          </div>
          <img src="/img/hero.png" alt="A cup of JagaD's signature coffee" className="hero-img" />
        </div>
      </div>

      <div className="socials-rail" aria-label="Follow us">
        <a href="#" aria-label="WhatsApp"><i className="ri-whatsapp-fill" /></a>
        <a href="#" aria-label="Telegram"><i className="ri-telegram-2-fill" /></a>
        <a href="#" aria-label="Instagram"><i className="ri-instagram-fill" /></a>
      </div>

      <a href="#menu" className="scroll-cue">
        <i className="ri-arrow-down-line" />
        Scroll down
      </a>
    </section>
  )
}
