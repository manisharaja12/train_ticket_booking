// Dummy train data
const trains = [
  {
    id: 1,
    name: "Rajdhani Express",
    number: "12001",
    from: "New Delhi",
    to: "Mumbai",
    departure: "16:55",
    arrival: "08:35",
    duration: "15h 40m",
    date: new Date().toISOString().split('T')[0],
    classes: {
      "1AC": { price: 3500, available: 12 },
      "2AC": { price: 2200, available: 24 },
      "3AC": { price: 1600, available: 48 },
      "SL": { price: 450, available: 72 }
    }
  },
  {
    id: 2,
    name: "Shatabdi Express",
    number: "12002",
    from: "New Delhi",
    to: "Chandigarh",
    departure: "07:20",
    arrival: "10:45",
    duration: "3h 25m",
    date: new Date().toISOString().split('T')[0],
    classes: {
      "CC": { price: 800, available: 36 },
      "EC": { price: 1200, available: 18 }
    }
  },
  {
    id: 3,
    name: "Duronto Express",
    number: "12259",
    from: "Mumbai",
    to: "New Delhi",
    departure: "21:30",
    arrival: "12:25",
    duration: "14h 55m",
    date: new Date().toISOString().split('T')[0],
    classes: {
      "1AC": { price: 3200, available: 8 },
      "2AC": { price: 2000, available: 16 },
      "3AC": { price: 1400, available: 32 },
      "SL": { price: 420, available: 64 }
    }
  },
  {
    id: 4,
    name: "Garib Rath",
    number: "12910",
    from: "Mumbai",
    to: "Haridwar",
    departure: "14:15",
    arrival: "06:30",
    duration: "16h 15m",
    date: new Date().toISOString().split('T')[0],
    classes: {
      "3AC": { price: 1100, available: 40 },
      "CC": { price: 650, available: 60 }
    }
  },
  {
    id: 5,
    name: "Jan Shatabdi",
    number: "12023",
    from: "Chandigarh",
    to: "New Delhi",
    departure: "17:40",
    arrival: "21:10",
    duration: "3h 30m",
    date: new Date().toISOString().split('T')[0],
    classes: {
      "CC": { price: 750, available: 42 },
      "2S": { price: 180, available: 80 }
    }
  }
];

// Cities data
export const cities = [
  "New Delhi", "Mumbai", "Kolkata", "Chennai", "Bangalore", 
  "Hyderabad", "Pune", "Ahmedabad", "Jaipur", "Chandigarh",
  "Lucknow", "Kanpur", "Nagpur", "Indore", "Bhopal", "Haridwar"
];

// Train classes
export const trainClasses = ["1AC", "2AC", "3AC", "SL", "CC", "EC", "2S"];

// Search trains based on criteria
export const searchTrains = (from, to, date, trainClass = null) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Searching trains:', { from, to, date, trainClass });
      
      // For debugging - always return at least one train if from/to are provided
      if (from && to) {
        console.log('From and To provided, returning test results');
        const testTrains = [
          {
            id: 999,
            name: "Test Express",
            number: "99999",
            from: from,
            to: to,
            departure: "10:00",
            arrival: "18:00",
            duration: "8h 00m",
            date: date,
            classes: {
              "SL": { price: 450, available: 72 },
              "3AC": { price: 1600, available: 48 }
            }
          }
        ];
        
        resolve(testTrains);
        return;
      }
      
      let filteredTrains = trains.filter(train => {
        const fromMatch = train.from === from;
        const toMatch = train.to === to;
        
        console.log(`Train ${train.name}: from="${train.from}" === "${from}" = ${fromMatch}, to="${train.to}" === "${to}" = ${toMatch}`);
        
        return fromMatch && toMatch;
      });

      // Update train dates to match search date
      filteredTrains = filteredTrains.map(train => ({
        ...train,
        date: date
      }));

      if (trainClass && trainClass !== '') {
        filteredTrains = filteredTrains.filter(train => 
          train.classes.hasOwnProperty(trainClass)
        );
      }

      console.log('Filtered trains:', filteredTrains);
      resolve(filteredTrains);
    }, 500);
  });
};

// Get train by ID
export const getTrainById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Getting train by ID:', id);
      let train = trains.find(train => train.id === parseInt(id));
      
      // If not found in real trains, create a test train
      if (!train && id == 999) {
        train = {
          id: 999,
          name: "Test Express",
          number: "99999",
          from: "Test Origin",
          to: "Test Destination",
          departure: "10:00",
          arrival: "18:00",
          duration: "8h 00m",
          date: new Date().toISOString().split('T')[0],
          classes: {
            "SL": { price: 450, available: 72 },
            "3AC": { price: 1600, available: 48 }
          }
        };
      }
      
      console.log('Found train:', train);
      resolve(train);
    }, 300);
  });
};

// Get available seats for a train
export const getAvailableSeats = (trainId, trainClass) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Getting seats for train:', trainId, 'class:', trainClass);
      
      let train = trains.find(t => t.id === parseInt(trainId));
      
      // If not found in real trains, create test train data
      if (!train && trainId == 999) {
        train = {
          id: 999,
          classes: {
            "SL": { price: 450, available: 72 },
            "3AC": { price: 1600, available: 48 }
          }
        };
      }
      
      if (train && train.classes[trainClass]) {
        const totalSeats = train.classes[trainClass].available + 20;
        const seats = [];
        
        for (let i = 1; i <= totalSeats; i++) {
          seats.push({
            number: i,
            isBooked: Math.random() < 0.3,
            isSelected: false
          });
        }
        
        resolve({
          seats,
          price: train.classes[trainClass].price,
          available: train.classes[trainClass].available
        });
      } else {
        resolve(null);
      }
    }, 400);
  });
};

// Book tickets
export const bookTickets = (bookingData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const pnr = 'PNR' + Math.random().toString(36).substr(2, 9).toUpperCase();
      resolve({
        success: true,
        pnr,
        bookingId: Date.now(),
        ...bookingData
      });
    }, 1000);
  });
};

export default {
  searchTrains,
  getTrainById,
  getAvailableSeats,
  bookTickets,
  cities,
  trainClasses
};