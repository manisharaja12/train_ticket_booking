import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cities, trainClasses } from '../../services/trainService'
import './SearchTrains.css'

const SearchTrains = () => {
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
    <div className="search-trains">
      <div className="container">
        <div className="search-header">
          <h1>Search Trains</h1>
          <p>Find the perfect train for your journey</p>
        </div>

        <div className="search-container">
          <form className="search-form-page" onSubmit={handleSearch}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="from">From Station</label>
                <select
                  id="from"
                  name="from"
                  value={searchForm.from}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                >
                  <option value="">Select Origin City</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="swap-container">
                <button 
                  type="button" 
                  className="swap-btn-page"
                  onClick={swapCities}
                  title="Swap cities"
                >
                  ⇄
                </button>
              </div>

              <div className="form-group">
                <label htmlFor="to">To Station</label>
                <select
                  id="to"
                  name="to"
                  value={searchForm.to}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                >
                  <option value="">Select Destination City</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="date">Journey Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={searchForm.date}
                  onChange={handleInputChange}
                  className="form-control"
                  min={today}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="class">Travel Class</label>
                <select
                  id="class"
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

              <div className="form-group">
                <button type="submit" className="btn btn-primary search-btn-full">
                  🔍 Search Trains
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Search Tips */}
        <div className="search-tips">
          <h3>Search Tips</h3>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">💡</div>
              <h4>Book in Advance</h4>
              <p>Book your tickets 60-120 days in advance for better availability and prices</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">📅</div>
              <h4>Flexible Dates</h4>
              <p>Try searching for nearby dates to find better deals and availability</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">🎯</div>
              <h4>Multiple Classes</h4>
              <p>Check different travel classes for the best combination of comfort and price</p>
            </div>
          </div>
        </div>

        {/* Popular Routes */}
        <div className="popular-searches">
          <h3>Popular Routes</h3>
          <div className="routes-list">
            <button className="route-btn" onClick={() => setSearchForm({...searchForm, from: 'New Delhi', to: 'Mumbai'})}>
              Delhi → Mumbai
            </button>
            <button className="route-btn" onClick={() => setSearchForm({...searchForm, from: 'Mumbai', to: 'Bangalore'})}>
              Mumbai → Bangalore
            </button>
            <button className="route-btn" onClick={() => setSearchForm({...searchForm, from: 'New Delhi', to: 'Kolkata'})}>
              Delhi → Kolkata
            </button>
            <button className="route-btn" onClick={() => setSearchForm({...searchForm, from: 'Chennai', to: 'Hyderabad'})}>
              Chennai → Hyderabad
            </button>
            <button className="route-btn" onClick={() => setSearchForm({...searchForm, from: 'New Delhi', to: 'Chandigarh'})}>
              Delhi → Chandigarh
            </button>
            <button className="route-btn" onClick={() => setSearchForm({...searchForm, from: 'Mumbai', to: 'Pune'})}>
              Mumbai → Pune
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchTrains