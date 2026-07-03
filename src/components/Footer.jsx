import './footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div>
          <h3>JagaD's Coffee</h3>
          <p>Experience the best Indonesian coffee, sourced directly from local farmers and crafted with passion.</p>
        </div>
        <ul className="socials">
          <li><a href="#" aria-label="Facebook"><i className="ri-facebook-fill" /></a></li>
          <li><a href="#" aria-label="Twitter"><i className="ri-twitter-fill" /></a></li>
          <li><a href="#" aria-label="Instagram"><i className="ri-instagram-fill" /></a></li>
          <li><a href="#" aria-label="LinkedIn"><i className="ri-linkedin-fill" /></a></li>
        </ul>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} JagaD's Coffee. All rights reserved.</p>
      </div>
    </footer>
  )
}
