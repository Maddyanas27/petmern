import "./Footer.css"
import { assets } from "../../assets/assets"

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo || "/placeholder.svg"} alt="AnasDel Logo" />
          <p>
            Experience culinary excellence with AnasDel's premium food delivery service. We bring restaurant-quality meals 
            right to your doorstep with speed, freshness, and unmatched taste. Join thousands of satisfied customers 
            who trust AnasDel for their daily dining needs.
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon || "/placeholder.svg"} alt="Facebook" />
            <img src={assets.twitter_icon || "/placeholder.svg"} alt="Twitter" />
            <img src={assets.linkedin_icon || "/placeholder.svg"} alt="LinkedIn" />
          </div>
        </div>
        
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Our Services</li>
            <li>Delivery Areas</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
        
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1-212-456-7890</li>
            <li>contact@anasdel.com</li>
            <li>support@anasdel.com</li>
            <li>123 Food Street, Cuisine City, CC 12345</li>
          </ul>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <h3>Stay Updated with AnasDel</h3>
        <p>Subscribe to our newsletter for exclusive offers, new menu items, and delivery updates.</p>
        <div className="newsletter-form">
          <input 
            type="email" 
            className="newsletter-input" 
            placeholder="Enter your email address"
          />
          <button className="newsletter-btn">Subscribe</button>
        </div>
      </div>

      <hr />
      <p className="footer-copyright">
        Copyright 2024 © AnasDel.com - All Rights Reserved. | Made with ❤️ for food lovers
      </p>

      {/* Back to Top Button */}
      <button className="back-to-top" onClick={scrollToTop}>
        ↑
      </button>
    </div>
  )
}

export default Footer
