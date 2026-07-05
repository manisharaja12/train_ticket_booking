import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            🚆 TrainBook
          </Link>
          
          <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className={`navbar-link ${isActive('/')}`}>
              Home
            </Link>
            <Link to="/search" className={`navbar-link ${isActive('/search')}`}>
              Search Trains
            </Link>
            <Link to="/login" className={`navbar-link ${isActive('/login')}`}>
              Login
            </Link>
            <Link to="/register" className={`navbar-link ${isActive('/register')}`}>
              Register
            </Link>
          </div>

          <button className="navbar-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar