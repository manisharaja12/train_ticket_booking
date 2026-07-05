import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { bookingAPI } from '../../services/api'
import './Payment.css'

const Payment = () => {
  const navigate = useNavigate()
  const [bookingData, setBookingData] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    upiId: '',
    bankAccount: ''
  })
  const [processing, setProcessing] = useState(false)
  const [bookingResult, setBookingResult] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const storedBookingData = sessionStorage.getItem('completeBookingData')
    if (!storedBookingData) {
      navigate('/search')
      return
    }
    setBookingData(JSON.parse(storedBookingData))
  }, [navigate])

  const handlePaymentDetailChange = (field, value) => {
    setPaymentDetails(prev => ({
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

  const validatePayment = () => {
    const newErrors = {}

    if (paymentMethod === 'card') {
      if (!paymentDetails.cardNumber || paymentDetails.cardNumber.length !== 16) {
        newErrors.cardNumber = 'Valid 16-digit card number required'
      }
      if (!paymentDetails.expiryDate) {
        newErrors.expiryDate = 'Expiry date required'
      }
      if (!paymentDetails.cvv || paymentDetails.cvv.length !== 3) {
        newErrors.cvv = 'Valid 3-digit CVV required'
      }
      if (!paymentDetails.cardName.trim()) {
        newErrors.cardName = 'Cardholder name required'
      }
    } else if (paymentMethod === 'upi') {
      if (!paymentDetails.upiId || !paymentDetails.upiId.includes('@')) {
        newErrors.upiId = 'Valid UPI ID required'
      }
    } else if (paymentMethod === 'netbanking') {
      if (!paymentDetails.bankAccount) {
        newErrors.bankAccount = 'Please select a bank'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    
    if (!validatePayment()) {
      return
    }

    setProcessing(true)
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Book the tickets
      const result = await bookingAPI.createBooking({
        ...bookingData,
        paymentMethod,
        paymentDetails: paymentMethod === 'card' ? {
          last4: paymentDetails.cardNumber.slice(-4),
          cardName: paymentDetails.cardName
        } : paymentMethod === 'upi' ? {
          upiId: paymentDetails.upiId
        } : {
          bank: paymentDetails.bankAccount
        }
      })
      
      setBookingResult(result)
      
      // Clear booking data from session storage
      sessionStorage.removeItem('bookingData')
      sessionStorage.removeItem('completeBookingData')
      
    } catch (error) {
      setErrors({ payment: 'Payment failed. Please try again.' })
    } finally {
      setProcessing(false)
    }
  }

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = matches && matches[0] || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(' ')
    } else {
      return v
    }
  }

  const handleCardNumberChange = (value) => {
    const formatted = formatCardNumber(value)
    const cleaned = formatted.replace(/\s/g, '')
    handlePaymentDetailChange('cardNumber', cleaned)
  }

  if (!bookingData) {
    return (
      <div className="payment">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading payment details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (bookingResult) {
    return (
      <div className="payment">
        <div className="container">
          <div className="booking-success">
            <div className="success-icon">✅</div>
            <h1>Booking Confirmed!</h1>
            <div className="booking-details">
              <h3>Booking Details</h3>
              <div className="detail-row">
                <span>PNR Number:</span>
                <span className="pnr">{bookingResult.pnr}</span>
              </div>
              <div className="detail-row">
                <span>Train:</span>
                <span>{bookingData.trainName} (#{bookingData.trainNumber})</span>
              </div>
              <div className="detail-row">
                <span>Route:</span>
                <span>{bookingData.from} → {bookingData.to}</span>
              </div>
              <div className="detail-row">
                <span>Date & Time:</span>
                <span>{bookingData.date} at {bookingData.departure}</span>
              </div>
              <div className="detail-row">
                <span>Class:</span>
                <span>{bookingData.class}</span>
              </div>
              <div className="detail-row">
                <span>Seats:</span>
                <span>{bookingData.seats.join(', ')}</span>
              </div>
              <div className="detail-row">
                <span>Passengers:</span>
                <span>{bookingData.passengers.length}</span>
              </div>
              <div className="detail-row total">
                <span>Total Paid:</span>
                <span>₹{bookingData.totalPrice}</span>
              </div>
            </div>
            <div className="success-actions">
              <button className="btn btn-primary" onClick={() => navigate('/')}>
                Book Another Ticket
              </button>
              <button className="btn btn-secondary" onClick={() => window.print()}>
                Print Ticket
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="payment">
      <div className="container">
        <div className="payment-header">
          <h1>Payment</h1>
          <p>Complete your booking by making the payment</p>
        </div>

        <div className="payment-content">
          {/* Booking Summary */}
          <div className="booking-summary-payment">
            <h3>Booking Summary</h3>
            <div className="summary-details">
              <div className="train-info">
                <h4>{bookingData.trainName}</h4>
                <span>#{bookingData.trainNumber}</span>
              </div>
              <div className="journey-info">
                <div className="route">{bookingData.from} → {bookingData.to}</div>
                <div className="timing">{bookingData.departure} - {bookingData.arrival}</div>
                <div className="date">{bookingData.date}</div>
              </div>
              <div className="booking-details">
                <div className="detail-item">
                  <span>Class:</span>
                  <span>{bookingData.class}</span>
                </div>
                <div className="detail-item">
                  <span>Seats:</span>
                  <span>{bookingData.seats.join(', ')}</span>
                </div>
                <div className="detail-item">
                  <span>Passengers:</span>
                  <span>{bookingData.passengers.length}</span>
                </div>
                <div className="detail-item total">
                  <span>Total Amount:</span>
                  <span>₹{bookingData.totalPrice}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="payment-form-container">
            <form className="payment-form" onSubmit={handlePayment}>
              {/* Payment Method Selection */}
              <div className="payment-methods">
                <h3>Select Payment Method</h3>
                <div className="method-options">
                  <label className={`method-option ${paymentMethod === 'card' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="method-content">
                      <span className="method-icon">💳</span>
                      <span>Credit/Debit Card</span>
                    </div>
                  </label>
                  <label className={`method-option ${paymentMethod === 'upi' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="method-content">
                      <span className="method-icon">📱</span>
                      <span>UPI</span>
                    </div>
                  </label>
                  <label className={`method-option ${paymentMethod === 'netbanking' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="netbanking"
                      checked={paymentMethod === 'netbanking'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="method-content">
                      <span className="method-icon">🏦</span>
                      <span>Net Banking</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Payment Details */}
              <div className="payment-details">
                {paymentMethod === 'card' && (
                  <div className="card-details">
                    <h4>Card Details</h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Card Number *</label>
                        <input
                          type="text"
                          value={formatCardNumber(paymentDetails.cardNumber)}
                          onChange={(e) => handleCardNumberChange(e.target.value)}
                          className={`form-control ${errors.cardNumber ? 'error' : ''}`}
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                        />
                        {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                      </div>
                      <div className="form-group">
                        <label>Cardholder Name *</label>
                        <input
                          type="text"
                          value={paymentDetails.cardName}
                          onChange={(e) => handlePaymentDetailChange('cardName', e.target.value)}
                          className={`form-control ${errors.cardName ? 'error' : ''}`}
                          placeholder="John Doe"
                        />
                        {errors.cardName && <span className="error-message">{errors.cardName}</span>}
                      </div>
                      <div className="form-group">
                        <label>Expiry Date *</label>
                        <input
                          type="month"
                          value={paymentDetails.expiryDate}
                          onChange={(e) => handlePaymentDetailChange('expiryDate', e.target.value)}
                          className={`form-control ${errors.expiryDate ? 'error' : ''}`}
                        />
                        {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
                      </div>
                      <div className="form-group">
                        <label>CVV *</label>
                        <input
                          type="password"
                          value={paymentDetails.cvv}
                          onChange={(e) => handlePaymentDetailChange('cvv', e.target.value)}
                          className={`form-control ${errors.cvv ? 'error' : ''}`}
                          placeholder="123"
                          maxLength="3"
                        />
                        {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="upi-details">
                    <h4>UPI Details</h4>
                    <div className="form-group">
                      <label>UPI ID *</label>
                      <input
                        type="text"
                        value={paymentDetails.upiId}
                        onChange={(e) => handlePaymentDetailChange('upiId', e.target.value)}
                        className={`form-control ${errors.upiId ? 'error' : ''}`}
                        placeholder="yourname@paytm"
                      />
                      {errors.upiId && <span className="error-message">{errors.upiId}</span>}
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="netbanking-details">
                    <h4>Select Your Bank</h4>
                    <div className="form-group">
                      <select
                        value={paymentDetails.bankAccount}
                        onChange={(e) => handlePaymentDetailChange('bankAccount', e.target.value)}
                        className={`form-control ${errors.bankAccount ? 'error' : ''}`}
                      >
                        <option value="">Select Bank</option>
                        <option value="SBI">State Bank of India</option>
                        <option value="HDFC">HDFC Bank</option>
                        <option value="ICICI">ICICI Bank</option>
                        <option value="AXIS">Axis Bank</option>
                        <option value="PNB">Punjab National Bank</option>
                        <option value="BOB">Bank of Baroda</option>
                      </select>
                      {errors.bankAccount && <span className="error-message">{errors.bankAccount}</span>}
                    </div>
                  </div>
                )}
              </div>

              {errors.payment && (
                <div className="payment-error">
                  {errors.payment}
                </div>
              )}

              {/* Payment Actions */}
              <div className="payment-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => navigate(-1)}
                  disabled={processing}
                >
                  ← Back
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={processing}
                >
                  {processing ? (
                    <>
                      <div className="processing-spinner"></div>
                      Processing...
                    </>
                  ) : (
                    `Pay ₹${bookingData.totalPrice}`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payment