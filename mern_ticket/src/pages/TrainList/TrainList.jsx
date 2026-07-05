import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { searchTrains } from '../../services/trainService'
import './TrainList.css'

const TrainList = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [trains, setTrains] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get search parameters
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const date = searchParams.get('date')
  const trainClass = searchParams.get('class')

  useEffect(() => {
    const fetchTrains = async () => {
      console.log('Search params:', { from, to, date, trainClass });
      
      if (!from || !to || !date) {
        console.log('Missing required params, redirecting to search');
        navigate('/search')
        return
      }

      try {
        setLoading(true)
        setError('')
        console.log('Calling searchTrains with:', from, to, date, trainClass);
        const results = await searchTrains(from, to, date, trainClass)
        console.log('Search results:', results);
        setTrains(results)
      } catch (err) {
        console.error('Search error:', err);
        setError('Failed to fetch trains. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchTrains()
  }, [from, to, date, trainClass, navigate])

  const handleBookNow = (trainId, selectedClass, price) => {
    navigate(`/seats/${trainId}?class=${selectedClass}&price=${price}`)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="train-list">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Searching for trains...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="train-list">
        <div className="container">
          <div className="error">
            <h2>❌ Error</h2>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={() => navigate('/search')}>
              Search Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="train-list">
      <div className="container">
        {/* Search Summary */}
        <div className="search-summary">
          <h1>Available Trains</h1>
          <div className="search-info">
            <span className="route">{from} → {to}</span>
            <span className="date">{formatDate(date)}</span>
            {trainClass && <span className="class">Class: {trainClass}</span>}
          </div>
          <p className="results-count">
            {trains.length} train{trains.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {trains.length === 0 ? (
          <div className="no-trains">
            <div className="no-trains-icon">🚂</div>
            <h2>No Trains Found</h2>
            <p>No trains available for the selected route and date.</p>
            <button className="btn btn-primary" onClick={() => navigate('/search')}>
              Try Different Search
            </button>
          </div>
        ) : (
          <div className="trains-container">
            {trains.map(train => (
              <div key={train.id} className="train-card">
                <div className="train-header">
                  <div className="train-info">
                    <h3 className="train-name">{train.name}</h3>
                    <p className="train-number">#{train.number}</p>
                  </div>
                  <div className="train-route">
                    <div className="station">
                      <span className="time">{train.departure}</span>
                      <span className="city">{train.from}</span>
                    </div>
                    <div className="duration">
                      <div className="duration-line"></div>
                      <span className="duration-text">{train.duration}</span>
                    </div>
                    <div className="station">
                      <span className="time">{train.arrival}</span>
                      <span className="city">{train.to}</span>
                    </div>
                  </div>
                </div>

                <div className="train-classes">
                  {Object.entries(train.classes).map(([className, classInfo]) => (
                    <div key={className} className="class-option">
                      <div className="class-info">
                        <span className="class-name">{className}</span>
                        <span className="class-price">₹{classInfo.price}</span>
                        <span className="class-availability">
                          {classInfo.available > 0 
                            ? `${classInfo.available} seats available`
                            : 'Waiting List'
                          }
                        </span>
                      </div>
                      <button 
                        className={`btn ${classInfo.available > 0 ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => handleBookNow(train.id, className, classInfo.price)}
                        disabled={classInfo.available === 0}
                      >
                        {classInfo.available > 0 ? 'Book Now' : 'WL'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modify Search */}
        <div className="modify-search">
          <button className="btn btn-secondary" onClick={() => navigate('/search')}>
            🔍 Modify Search
          </button>
        </div>
      </div>
    </div>
  )
}

export default TrainList