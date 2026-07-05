import { useState, useEffect } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { getTrainById, getAvailableSeats } from '../../services/trainService'
import './SeatSelection.css'

const SeatSelection = () => {
  const { trainId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  
  const [train, setTrain] = useState(null)
  const [seats, setSeats] = useState([])
  const [selectedSeats, setSelectedSeats] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  
  const trainClass = searchParams.get('class')
  const seatPrice = parseInt(searchParams.get('price')) || 0

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError('')
        
        const [trainData, seatData] = await Promise.all([
          getTrainById(trainId),
          getAvailableSeats(trainId, trainClass)
        ])
        
        if (!trainData || !seatData) {
          setError('Train or seat information not found')
          return
        }
        
        setTrain(trainData)
        setSeats(seatData.seats)
      } catch (err) {
        setError('Failed to load seat information')
      } finally {
        setLoading(false)
      }
    }

    if (trainId && trainClass) {
      fetchData()
    } else {
      navigate('/search')
    }
  }, [trainId, trainClass, navigate])

  const handleSeatClick = (seatNumber) => {
    if (seats.find(s => s.number === seatNumber)?.isBooked) return
    
    setSelectedSeats(prev => {
      if (prev.includes(seatNumber)) {
        return prev.filter(s => s !== seatNumber)
      } else if (prev.length < 6) { // Max 6 seats per booking
        return [...prev, seatNumber]
      }
      return prev
    })
  }

  const handleProceedToBooking = () => {
    if (selectedSeats.length === 0) return
    
    const bookingData = {
      trainId,
      trainName: train.name,
      trainNumber: train.number,
      from: train.from,
      to: train.to,
      departure: train.departure,
      arrival: train.arrival,
      date: train.date,
      class: trainClass,
      seats: selectedSeats,
      seatPrice,
      totalPrice: selectedSeats.length * seatPrice
    }
    
    // Store booking data in sessionStorage
    sessionStorage.setItem('bookingData', JSON.stringify(bookingData))
    navigate('/booking')
  }

  const getSeatClass = (seat) => {
    if (seat.isBooked) return 'seat booked'
    if (selectedSeats.includes(seat.number)) return 'seat selected'
    return 'seat available'
  }

  if (loading) {
    return (
      <div className="seat-selection">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading seat layout...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !train) {
    return (
      <div className="seat-selection">
        <div className="container">
          <div className="error">
            <h2>❌ Error</h2>
            <p>{error || 'Train information not found'}</p>
            <button className="btn btn-primary" onClick={() => navigate('/search')}>
              Back to Search
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="seat-selection">
      <div className="container">
        {/* Train Info Header */}
        <div className="train-info-header">
          <h1>Select Seats</h1>
          <div className="train-details">
            <div className="train-name-number">
              <h2>{train.name}</h2>
              <span>#{train.number}</span>
            </div>
            <div className="journey-info">
              <div className="route">
                <span>{train.from}</span>
                <span className="arrow">→</span>
                <span>{train.to}</span>
              </div>
              <div className="timing">
                <span>{train.departure} - {train.arrival}</span>
                <span className="class-info">Class: {trainClass}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="seat-selection-content">
          {/* Seat Legend */}
          <div className="seat-legend">
            <div className="legend-item">
              <div className="seat available"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="seat selected"></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="seat booked"></div>
              <span>Booked</span>
            </div>
          </div>

          {/* Seat Layout */}
          <div className="seat-layout">
            <div className="coach-header">
              <h3>Coach Layout - {trainClass}</h3>
              <p>Click on available seats to select (Max 6 seats)</p>
            </div>
            
            <div className="seats-container">
              <div className="seats-grid">
                {seats.map(seat => (
                  <button
                    key={seat.number}
                    className={getSeatClass(seat)}
                    onClick={() => handleSeatClick(seat.number)}
                    disabled={seat.isBooked}
                    title={`Seat ${seat.number} - ${seat.isBooked ? 'Booked' : 'Available'}`}
                  >
                    {seat.number}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="booking-summary">
            <h3>Booking Summary</h3>
            <div className="summary-details">
              <div className="summary-row">
                <span>Selected Seats:</span>
                <span>
                  {selectedSeats.length > 0 
                    ? selectedSeats.join(', ') 
                    : 'None selected'
                  }
                </span>
              </div>
              <div className="summary-row">
                <span>Seat Price:</span>
                <span>₹{seatPrice} per seat</span>
              </div>
              <div className="summary-row">
                <span>Number of Seats:</span>
                <span>{selectedSeats.length}</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount:</span>
                <span>₹{selectedSeats.length * seatPrice}</span>
              </div>
            </div>
            
            <div className="booking-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => navigate(-1)}
              >
                ← Back
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleProceedToBooking}
                disabled={selectedSeats.length === 0}
              >
                Proceed to Booking →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SeatSelection