import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home/Home'
import SearchTrains from './pages/SearchTrains/SearchTrains'
import TrainList from './pages/TrainList/TrainList'
import SeatSelection from './pages/SeatSelection/SeatSelection'
import Booking from './pages/Booking/Booking'
import Payment from './pages/Payment/Payment'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchTrains />} />
            <Route path="/trains" element={<TrainList />} />
            <Route path="/seats/:trainId" element={<SeatSelection />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App