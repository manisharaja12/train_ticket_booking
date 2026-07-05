import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🚆 TrainBook</h3>
            <p>Your trusted partner for train ticket booking across India.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/search">Search Trains</a></li>
              <li><a href="/login">Login</a></li>
              <li><a href="/register">Register</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📞 1800-123-4567</p>
            <p>✉️ support@trainbook.com</p>
            <p>🕒 24/7 Customer Support</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 TrainBook. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer