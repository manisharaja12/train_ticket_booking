import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Booking.css'

const Booking = () => {
  const navigate = useNavigate()
  const [bookingData, setBookingData] = useState(null)
  const [passengers, setPassengers] = useState([])
  const [contactInfo, setContactInfo] = useState({
    email: '',
    phone: ''
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    // Get booking data from sessionStorage
    const storedBookingData = sessionStorage.getItem('bookingData')
    if (!storedBookingData) {
      navigate('/search')
      return
    }

    const data = JSON.parse(storedBookingData)
    setBookingData(data)

    // Initialize passenger forms
    const initialPassengers = data.seats.map((seatNumber, index) => ({
      id: index + 1,
      seatNumber,
      name: '',
      age: '',
      gender: '',
      berth: 'No Preference'
    }))
    setPassengers(initialPassengers)
  }, [navigate])

  const handlePassengerChange = (passengerId, field, value) => {
    setPassengers(prev => 
      prev.map(passenger => 
        passenger.id === passengerId 
          ? { ...passenger, [field]: value }
          : passenger
      )
    )
    
    // Clear error for this field
    if (errors[`passenger_${passengerId}_${field}`]) {
      setErrors(prev => ({
        ...prev,
        [`passenger_${passengerId}_${field}`]: ''
      }))
    }
  }

  const handleContactChange = (field, value) => {
    setContactInfo(prev => ({
      ...prev,
      [field]: value
    }))
    
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

  
    if (!contactInfo.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(contactInfo.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!contactInfo.phone) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(contactInfo.phone)) {
      newErrors.phone = 'Phone number must be 10 digits'
    }

    passengers.forEach(passenger => {
      if (!passenger.name.trim()) {
        newErrors[`passenger_${passenger.id}_name`] = 'Name is required'
      }
      if (!passenger.age || passenger.age < 1 || passenger.age > 120) {
        newErrors[`passenger_${passenger.id}_age`] = 'Valid age is required'
      }
      if (!passenger.gender) {
        newErrors[`passenger_${passenger.id}_gender`] = 'Gender is required'
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }


    const completeBookingData = {
      ...bookingData,
      passengers,
      contactInfo,
      bookingTime: new Date().toISOString()
    }

    sessionStorage.setItem('completeBookingData', JSON.stringify(completeBookingData))
    navigate('/payment')
  }

  if (!bookingData) {
    return (
      <div className="booking">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading booking details...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="booking">
      <div className="container">
        <div className="booking-header">
          <h1>Passenger Details</h1>
          <p>Please provide passenger information for your journey</p>
        </div>

        <div className="booking-content">
          {/* Journey Summary */}
          <div className="journey-summary">
            <h3>Journey Summary</h3>
            <div className="summary-card">
              <div className="train-info">
                <h4>{bookingData.trainName}</h4>
                <span>#{bookingData.trainNumber}</span>
              </div>
              <div className="journey-details">
                <div className="route">
                  <span>{bookingData.from}</span>
                  <span className="arrow">→</span>
                  <span>{bookingData.to}</span>
                </div>
                <div className="timing">
                  <span>{bookingData.departure} - {bookingData.arrival}</span>
                </div>
                <div className="booking-info">
                  <span>Class: {bookingData.class}</span>
                  <span>Seats: {bookingData.seats.join(', ')}</span>
                  <span className="total-amount">Total: ₹{bookingData.totalPrice}</span>
                </div>
              </div>
            </div>
          </div>

     
          <div className="booking-form-container">
            <form className="booking-form" onSubmit={handleSubmit}>
         
              <div className="form-section">
                <h3>Contact Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      value={contactInfo.email}
                      onChange={(e) => handleContactChange('email', e.target.value)}
                      className={`form-control ${errors.email ? 'error' : ''}`}
                      placeholder="Enter your email"
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      value={contactInfo.phone}
                      onChange={(e) => handleContactChange('phone', e.target.value)}
                      className={`form-control ${errors.phone ? 'error' : ''}`}
                      placeholder="Enter 10-digit phone number"
                      maxLength="10"
                    />
                    {errors.phone && <span className="error-message">{errors.phone}</span>}
                  </div>
                </div>
              </div>

         
              <div className="form-section">
                <h3>Passenger Details</h3>
                {passengers.map((passenger, index) => (
                  <div key={passenger.id} className="passenger-form">
                    <h4>Passenger {index + 1} - Seat {passenger.seatNumber}</h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor={`name_${passenger.id}`}>Full Name *</label>
                        <input
                          type="text"
                          id={`name_${passenger.id}`}
                          value={passenger.name}
                          onChange={(e) => handlePassengerChange(passenger.id, 'name', e.target.value)}
                          className={`form-control ${errors[`passenger_${passenger.id}_name`] ? 'error' : ''}`}
                          placeholder="Enter full name"
                        />
                        {errors[`passenger_${passenger.id}_name`] && 
                          <span className="error-message">{errors[`passenger_${passenger.id}_name`]}</span>
                        }
                      </div>
                      <div className="form-group">
                        <label htmlFor={`age_${passenger.id}`}>Age *</label>
                        <input
                          type="number"
                          id={`age_${passenger.id}`}
                          value={passenger.age}
                          onChange={(e) => handlePassengerChange(passenger.id, 'age', e.target.value)}
                          className={`form-control ${errors[`passenger_${passenger.id}_age`] ? 'error' : ''}`}
                          placeholder="Age"
                          min="1"
                          max="120"
                        />
                        {errors[`passenger_${passenger.id}_age`] && 
                          <span className="error-message">{errors[`passenger_${passenger.id}_age`]}</span>
                        }
                      </div>
                      <div className="form-group">
                        <label htmlFor={`gender_${passenger.id}`}>Gender *</label>
                        <select
                          id={`gender_${passenger.id}`}
                          value={passenger.gender}
                          onChange={(e) => handlePassengerChange(passenger.id, 'gender', e.target.value)}
                          className={`form-control ${errors[`passenger_${passenger.id}_gender`] ? 'error' : ''}`}
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors[`passenger_${passenger.id}_gender`] && 
                          <span className="error-message">{errors[`passenger_${passenger.id}_gender`]}</span>
                        }
                      </div>
                      <div className="form-group">
                        <label htmlFor={`berth_${passenger.id}`}>Berth Preference</label>
                        <select
                          id={`berth_${passenger.id}`}
                          value={passenger.berth}
                          onChange={(e) => handlePassengerChange(passenger.id, 'berth', e.target.value)}
                          className="form-control"
                        >
                          <option value="No Preference">No Preference</option>
                          <option value="Lower">Lower</option>
                          <option value="Middle">Middle</option>
                          <option value="Upper">Upper</option>
                          <option value="Side Lower">Side Lower</option>
                          <option value="Side Upper">Side Upper</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Form Actions */}
              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => navigate(-1)}
                >
                  ← Back to Seats
                </button>
                <button type="submit" className="btn btn-primary">
                  Proceed to Payment →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Booking