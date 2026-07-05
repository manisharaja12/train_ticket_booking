import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cities, trainClasses } from '../../services/trainService'
import './Home.css'

const Home = () => {
  const navigate = useNavigate()
  const [searchForm, setSearchForm] = useState({
    from: '',
    to: '',
    date: '',
    class: ''
  })

  const handleInputChange = (e) => {
    setSearchForm({
      ...searchForm,
      [e.target.name]: e.target.value
    })
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchForm.from && searchForm.to && searchForm.date) {
      const searchParams = new URLSearchParams(searchForm)
      navigate(`/trains?${searchParams.toString()}`)
    }
  }

  const swapCities = () => {
    setSearchForm({
      ...searchForm,
      from: searchForm.to,
      to: searchForm.from
    })
  }

  // Get today's date for min date input
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">
                Book Your Train Journey
                <span className="highlight"> Seamlessly</span>
              </h1>
              <p className="hero-subtitle">
                Fast, reliable, and convenient train ticket booking across India
              </p>
              
              {/* Search Form */}
              <form className="search-form" onSubmit={handleSearch}>
                <div className="search-row">
                  <div className="search-group">
                    <label>From</label>
                    <select
                      name="from"
                      value={searchForm.from}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="">Select Origin</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                  
                  <button 
                    type="button" 
                    className="swap-btn"
                    onClick={swapCities}
                    title="Swap cities"
                  >
                    ⇄
                  </button>
                  
                  <div className="search-group">
                    <label>To</label>
                    <select
                      name="to"
                      value={searchForm.to}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="">Select Destination</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="search-group">
                    <label>Date</label>
                    <input
                      type="date"
                      name="date"
                      value={searchForm.date}
                      onChange={handleInputChange}
                      className="form-control"
                      min={today}
                      required
                    />
                  </div>
                  
                  <div className="search-group">
                    <label>Class</label>
                    <select
                      name="class"
                      value={searchForm.class}
                      onChange={handleInputChange}
                      className="form-control"
                    >
                      <option value="">All Classes</option>
                      {trainClasses.map(cls => (
                        <option key={cls} value={cls}>{cls}</option>
                      ))}
                    </select>
                  </div>
                  
                  <button type="submit" className="btn btn-primary search-btn">
                    🔍 Search Trains
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose TrainBook?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Booking</h3>
              <p>Book your tickets in under 2 minutes with our streamlined process</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payment</h3>
              <p>Your transactions are protected with bank-level security</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Book tickets on the go with our responsive mobile interface</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎫</div>
              <h3>Instant Confirmation</h3>
              <p>Get your e-tickets instantly after successful payment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="popular-routes">
        <div className="container">
          <h2 className="section-title">Popular Routes</h2>
          <div className="routes-grid">
            <div className="route-card">
              <h4>Delhi → Mumbai</h4>
              <p>Starting from ₹450</p>
            </div>
            <div className="route-card">
              <h4>Mumbai → Bangalore</h4>
              <p>Starting from ₹380</p>
            </div>
            <div className="route-card">
              <h4>Delhi → Kolkata</h4>
              <p>Starting from ₹420</p>
            </div>
            <div className="route-card">
              <h4>Chennai → Hyderabad</h4>
              <p>Starting from ₹320</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home