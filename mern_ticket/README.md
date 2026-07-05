# 🚆 TrainBook - Train Ticket Booking Web Application

A modern, responsive train ticket booking web application built with React + Vite. This application provides a complete booking experience from searching trains to payment processing.

## ✨ Features

### 🎯 Core Functionality
- **Train Search**: Search trains by origin, destination, date, and class
- **Real-time Results**: Display available trains with pricing and availability
- **Seat Selection**: Interactive seat layout with visual seat selection
- **Passenger Details**: Comprehensive passenger information form
- **Payment Processing**: Multiple payment methods (Card, UPI, Net Banking)
- **Booking Confirmation**: Generate PNR and booking confirmation

### 🎨 UI/UX Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern Railway Theme**: Clean, professional railway-inspired design
- **Interactive Elements**: Hover effects, transitions, and animations
- **Form Validation**: Real-time form validation with error messages
- **Loading States**: Smooth loading indicators and processing states

### 🔐 Authentication
- **User Registration**: Complete signup process with validation
- **User Login**: Secure login with demo credentials
- **Session Management**: Basic session handling with localStorage

## 🏗️ Project Structure

```
src/
├── assets/
│   └── images/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── Footer.jsx
│   └── Footer.css
├── pages/
│   ├── Home/
│   │   ├── Home.jsx
│   │   └── Home.css
│   ├── SearchTrains/
│   │   ├── SearchTrains.jsx
│   │   └── SearchTrains.css
│   ├── TrainList/
│   │   ├── TrainList.jsx
│   │   └── TrainList.css
│   ├── SeatSelection/
│   │   ├── SeatSelection.jsx
│   │   └── SeatSelection.css
│   ├── Booking/
│   │   ├── Booking.jsx
│   │   └── Booking.css
│   ├── Payment/
│   │   ├── Payment.jsx
│   │   └── Payment.css
│   ├── Login/
│   │   ├── Login.jsx
│   │   └── Login.css
│   └── Register/
│       ├── Register.jsx
│       └── Register.css
├── services/
│   └── trainService.js
├── App.jsx
├── App.css
└── main.jsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd mern_ticket
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📱 Pages & Features

### 🏠 Home Page
- Hero section with search form
- Popular routes display
- Feature highlights
- Responsive design

### 🔍 Search Trains Page
- Advanced search form
- Search tips and popular routes
- City and class selection

### 🚂 Train List Page
- Display search results
- Train details with timing
- Multiple class options
- Real-time availability

### 💺 Seat Selection Page
- Interactive seat layout
- Visual seat status (Available/Selected/Booked)
- Price calculation
- Booking summary

### 👥 Booking Page
- Passenger details form
- Contact information
- Form validation
- Journey summary

### 💳 Payment Page
- Multiple payment methods
- Secure payment forms
- Booking confirmation
- PNR generation

### 🔐 Authentication Pages
- User registration with validation
- Login with demo credentials
- Social login options (UI only)

## 🎮 Demo Credentials

For testing the login functionality:
- **Email**: demo@trainbook.com
- **Password**: demo123

## 🛠️ Technologies Used

- **Frontend**: React 18, React Router DOM
- **Build Tool**: Vite
- **Styling**: Pure CSS with modern features
- **State Management**: React Hooks (useState, useEffect)
- **Data**: Mock data with simulated API calls
- **Icons**: Unicode emojis for lightweight icons

## 📊 Dummy Data

The application includes comprehensive dummy data:
- **5 Sample Trains** with different routes and classes
- **16 Cities** across India
- **Multiple Train Classes** (1AC, 2AC, 3AC, SL, CC, EC, 2S)
- **Realistic Pricing** and availability
- **Seat Layouts** with booking simulation

## 🎨 Design Features

### Color Scheme
- Primary: Linear gradient (#667eea to #764ba2)
- Secondary: Professional grays and whites
- Success: Green (#28a745)
- Error: Red (#dc3545)

### Typography
- Font Family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Responsive font sizes
- Proper font weights and spacing

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 320px - 767px

## 🔄 User Flow

1. **Home** → Search for trains
2. **Search** → Enter journey details
3. **Train List** → Select train and class
4. **Seat Selection** → Choose seats
5. **Booking** → Enter passenger details
6. **Payment** → Complete payment
7. **Confirmation** → Receive PNR

## 🚀 Performance Features

- **Code Splitting**: Organized component structure
- **Optimized Images**: Lightweight design elements
- **Efficient Rendering**: Proper React patterns
- **Fast Loading**: Minimal dependencies
- **Smooth Animations**: CSS transitions and transforms

## 📱 Mobile Optimization

- Touch-friendly interface
- Optimized form inputs
- Responsive navigation
- Mobile-first approach
- Proper viewport handling

## 🔧 Customization

### Adding New Cities
Edit `src/services/trainService.js` and add cities to the `cities` array.

### Adding New Trains
Add train objects to the `trains` array in `trainService.js`.

### Styling Changes
Each component has its own CSS file for easy customization.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite team for the fast build tool
- Railway design inspiration from IRCTC
- Modern web design patterns and best practices

---

**Happy Booking! 🚆✨**