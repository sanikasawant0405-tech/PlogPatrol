import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer>
      <div className="footer-container">

        <div className="footer-section">
          <h2>About Us</h2>
          <p>
            We are a community dedicated to combining fitness with
            environmental care.
          </p>
        </div>

       <div className="footer-section">
  <h2>Quick Links</h2>
  <Link to="/login">User Login</Link>
  <Link to="/donor">Donor Login</Link>
  <Link to="/events">Events</Link>
  <Link to="/gallery">Gallery</Link>
</div>

        <div className="footer-section">
          <h2>Contact Us</h2>
          <a href="mailto:info@ploggingwebsite.com">
            info@ploggingwebsite.com
          </a>
          <a href="tel:+1234567890">+123 456 7890</a>
        </div>

        <div className="footer-section">
          <h2>Follow Us</h2>
          <div className="social-icons">
            <a href="https://facebook.com"><FaFacebookF /></a>
            <a href="https://twitter.com"><FaTwitter /></a>
            <a href="https://instagram.com"><FaInstagram /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2024 PlogPatrol. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
