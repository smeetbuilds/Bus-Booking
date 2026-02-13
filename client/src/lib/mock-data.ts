export interface BusRoute {
  id: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  basePrice: number;
  boardingPoints: { name: string; time: string; address: string }[];
  droppingPoints: { name: string; time: string; address: string }[];
}

export interface Bus {
  id: string;
  name: string;
  operator: string;
  type: string;
  rating: number;
  totalRatings: number;
  amenities: string[];
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  seatsAvailable: number;
  totalSeats: number;
  routeId: string;
  from: string;
  to: string;
  boardingPoints: string[];
  droppingPoints: string[];
  hasUpperDeck: boolean;
}

export interface Seat {
  id: string;
  number: string;
  type: "seater" | "sleeper" | "semi-sleeper";
  deck: "lower" | "upper";
  row: number;
  col: number;
  price: number;
  status: "available" | "booked" | "selected" | "blocked";
  gender?: "male" | "female";
}

export interface Booking {
  id: string;
  pnr: string;
  busName: string;
  operator: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  passengers: Passenger[];
  totalAmount: number;
  status: "confirmed" | "cancelled" | "pending" | "completed";
  paymentMethod: string;
  bookedAt: string;
  seatNumbers: string[];
}

export interface Passenger {
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  seatNumber: string;
}

export const popularCities = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
  "Pune", "Ahmedabad", "Jaipur", "Goa", "Kolkata",
  "Lucknow", "Kochi", "Mysore", "Udaipur", "Coimbatore",
  "Nagpur", "Indore", "Chandigarh", "Vizag", "Surat"
];

export const routes: BusRoute[] = [
  {
    id: "r1", from: "Mumbai", to: "Pune", distance: "150 km", duration: "3h 30m", basePrice: 350,
    boardingPoints: [
      { name: "Dadar", time: "06:00", address: "Dadar TT Circle, Near Dadar Station" },
      { name: "Sion", time: "06:20", address: "Sion Bus Stop, Eastern Express Highway" },
      { name: "Vashi", time: "06:50", address: "Vashi Bus Depot, Sector 17" },
    ],
    droppingPoints: [
      { name: "Wakad", time: "09:00", address: "Wakad Bridge, Mumbai-Pune Highway" },
      { name: "Hinjewadi", time: "09:15", address: "Hinjewadi Phase 1 Gate" },
      { name: "Shivajinagar", time: "09:30", address: "Shivajinagar Bus Stand" },
    ],
  },
  {
    id: "r2", from: "Bangalore", to: "Chennai", distance: "350 km", duration: "6h 00m", basePrice: 650,
    boardingPoints: [
      { name: "Majestic", time: "22:00", address: "Kempegowda Bus Station, Platform 12" },
      { name: "Silk Board", time: "22:30", address: "Silk Board Junction, Near Flyover" },
      { name: "Electronic City", time: "22:50", address: "Infosys Gate, Electronic City" },
    ],
    droppingPoints: [
      { name: "Koyambedu", time: "04:00", address: "CMBT Bus Stand, Koyambedu" },
      { name: "T Nagar", time: "04:20", address: "Pondy Bazaar, T Nagar" },
      { name: "Guindy", time: "04:35", address: "Guindy Bus Stop, Anna Salai" },
    ],
  },
  {
    id: "r3", from: "Delhi", to: "Jaipur", distance: "280 km", duration: "5h 30m", basePrice: 550,
    boardingPoints: [
      { name: "Kashmere Gate", time: "06:00", address: "ISBT Kashmere Gate, Gate No. 4" },
      { name: "Dhaula Kuan", time: "06:30", address: "Dhaula Kuan Metro Station" },
      { name: "Gurugram", time: "07:00", address: "IFFCO Chowk, Gurugram" },
    ],
    droppingPoints: [
      { name: "Sindhi Camp", time: "11:30", address: "Sindhi Camp Bus Stand, Jaipur" },
      { name: "MI Road", time: "11:45", address: "MI Road, Near Panch Batti" },
    ],
  },
  {
    id: "r4", from: "Hyderabad", to: "Bangalore", distance: "570 km", duration: "8h 00m", basePrice: 850,
    boardingPoints: [
      { name: "Mahatma Gandhi Bus Station", time: "21:00", address: "MGBS, Imlibun" },
      { name: "Miyapur", time: "21:30", address: "Miyapur Metro Station" },
      { name: "Shamshabad", time: "22:00", address: "Near RGI Airport, Shamshabad" },
    ],
    droppingPoints: [
      { name: "Majestic", time: "05:00", address: "Kempegowda Bus Station" },
      { name: "Silk Board", time: "05:30", address: "Silk Board Junction" },
    ],
  },
  {
    id: "r5", from: "Mumbai", to: "Goa", distance: "590 km", duration: "10h 00m", basePrice: 900,
    boardingPoints: [
      { name: "Dadar", time: "18:00", address: "Dadar TT Circle, Near Station" },
      { name: "Vashi", time: "18:40", address: "Vashi Bus Depot" },
      { name: "Panvel", time: "19:15", address: "Panvel Bus Stand, Old Mumbai-Goa Highway" },
    ],
    droppingPoints: [
      { name: "Mapusa", time: "04:00", address: "Mapusa Bus Stand" },
      { name: "Panjim", time: "04:30", address: "Kadamba Bus Stand, Panjim" },
      { name: "Margao", time: "05:00", address: "Margao Bus Stand, KTC" },
    ],
  },
  {
    id: "r6", from: "Chennai", to: "Coimbatore", distance: "505 km", duration: "8h 30m", basePrice: 700,
    boardingPoints: [
      { name: "Koyambedu", time: "21:30", address: "CMBT, Koyambedu" },
      { name: "Tambaram", time: "22:00", address: "Tambaram Bus Stand" },
    ],
    droppingPoints: [
      { name: "Gandhipuram", time: "06:00", address: "Gandhipuram Bus Stand" },
      { name: "Ukkadam", time: "06:15", address: "Ukkadam Bus Stand" },
    ],
  },
  {
    id: "r7", from: "Pune", to: "Bangalore", distance: "840 km", duration: "12h 00m", basePrice: 1100,
    boardingPoints: [
      { name: "Shivajinagar", time: "17:00", address: "Shivajinagar Bus Stand" },
      { name: "Swargate", time: "17:30", address: "Swargate Bus Depot" },
      { name: "Katraj", time: "17:50", address: "Katraj Tunnel, NH4" },
    ],
    droppingPoints: [
      { name: "Majestic", time: "05:00", address: "Kempegowda Bus Station" },
      { name: "Koramangala", time: "05:20", address: "Koramangala, Sony World Junction" },
    ],
  },
  {
    id: "r8", from: "Delhi", to: "Chandigarh", distance: "250 km", duration: "5h 00m", basePrice: 500,
    boardingPoints: [
      { name: "Kashmere Gate", time: "07:00", address: "ISBT Kashmere Gate" },
      { name: "Karnal Bypass", time: "08:30", address: "Karnal Bypass, NH1" },
    ],
    droppingPoints: [
      { name: "Sector 17", time: "12:00", address: "ISBT Sector 17, Chandigarh" },
      { name: "Sector 43", time: "12:15", address: "ISBT Sector 43, Chandigarh" },
    ],
  },
  {
    id: "r9", from: "Ahmedabad", to: "Mumbai", distance: "530 km", duration: "8h 30m", basePrice: 750,
    boardingPoints: [
      { name: "Paldi", time: "20:00", address: "Paldi Bus Stand, Ahmedabad" },
      { name: "Maninagar", time: "20:20", address: "Maninagar BRTS Stop" },
    ],
    droppingPoints: [
      { name: "Borivali", time: "04:00", address: "Borivali Bus Depot" },
      { name: "Dadar", time: "04:30", address: "Dadar TT Circle" },
    ],
  },
  {
    id: "r10", from: "Kolkata", to: "Vizag", distance: "880 km", duration: "14h 00m", basePrice: 1200,
    boardingPoints: [
      { name: "Esplanade", time: "16:00", address: "Esplanade Bus Depot, Kolkata" },
      { name: "Howrah", time: "16:30", address: "Howrah Bus Stand" },
    ],
    droppingPoints: [
      { name: "RTC Complex", time: "06:00", address: "RTC Complex, Vizag" },
      { name: "Gajuwaka", time: "06:20", address: "Gajuwaka Junction, Vizag" },
    ],
  },
];

export const buses: Bus[] = [
  {
    id: "b1", name: "Volvo Multi-Axle A/C Sleeper", operator: "VRL Travels",
    type: "AC Sleeper", rating: 4.5, totalRatings: 2340, amenities: ["WiFi", "Charging Point", "Blanket", "Water Bottle"],
    departureTime: "21:00", arrivalTime: "06:30", duration: "9h 30m", price: 950,
    seatsAvailable: 18, totalSeats: 36, routeId: "r5", from: "Mumbai", to: "Goa",
    boardingPoints: ["Dadar", "Vashi", "Panvel"], droppingPoints: ["Mapusa", "Panjim", "Margao"], hasUpperDeck: true
  },
  {
    id: "b2", name: "Scania AC Multi-Axle Seater", operator: "SRS Travels",
    type: "AC Seater", rating: 4.2, totalRatings: 1856, amenities: ["Charging Point", "Reading Light"],
    departureTime: "22:30", arrivalTime: "05:00", duration: "6h 30m", price: 750,
    seatsAvailable: 22, totalSeats: 40, routeId: "r2", from: "Bangalore", to: "Chennai",
    boardingPoints: ["Majestic", "Electronic City", "Silk Board"], droppingPoints: ["Koyambedu", "Guindy", "T Nagar"], hasUpperDeck: false
  },
  {
    id: "b3", name: "Mercedes Benz Multi-Axle Semi-Sleeper", operator: "Orange Travels",
    type: "AC Semi-Sleeper", rating: 4.7, totalRatings: 3102, amenities: ["WiFi", "Charging Point", "Blanket", "Snacks", "Water Bottle"],
    departureTime: "20:00", arrivalTime: "04:30", duration: "8h 30m", price: 1200,
    seatsAvailable: 12, totalSeats: 30, routeId: "r4", from: "Hyderabad", to: "Bangalore",
    boardingPoints: ["Ameerpet", "Miyapur", "Gachibowli"], droppingPoints: ["Majestic", "Koramangala", "HSR Layout"], hasUpperDeck: true
  },
  {
    id: "b4", name: "Volvo B11R A/C Seater Pushback", operator: "KSRTC Airavat",
    type: "AC Seater", rating: 4.3, totalRatings: 4500, amenities: ["Charging Point", "Water Bottle"],
    departureTime: "23:00", arrivalTime: "05:30", duration: "6h 30m", price: 680,
    seatsAvailable: 28, totalSeats: 44, routeId: "r2", from: "Bangalore", to: "Chennai",
    boardingPoints: ["Majestic", "Shantinagar"], droppingPoints: ["Koyambedu", "CMBT"], hasUpperDeck: false
  },
  {
    id: "b5", name: "Bharat Benz AC Sleeper", operator: "Neeta Travels",
    type: "AC Sleeper", rating: 4.1, totalRatings: 1205, amenities: ["Charging Point", "Blanket", "Water Bottle"],
    departureTime: "19:30", arrivalTime: "03:00", duration: "7h 30m", price: 450,
    seatsAvailable: 8, totalSeats: 30, routeId: "r1", from: "Mumbai", to: "Pune",
    boardingPoints: ["Borivali", "Dadar", "Sion"], droppingPoints: ["Wakad", "Hinjewadi", "Shivajinagar"], hasUpperDeck: true
  },
  {
    id: "b6", name: "Volvo 9600 AC Sleeper", operator: "Paulo Travels",
    type: "AC Sleeper", rating: 4.6, totalRatings: 2876, amenities: ["WiFi", "Charging Point", "Blanket", "Snacks", "TV"],
    departureTime: "21:30", arrivalTime: "07:00", duration: "9h 30m", price: 1050,
    seatsAvailable: 15, totalSeats: 36, routeId: "r5", from: "Mumbai", to: "Goa",
    boardingPoints: ["Borivali", "Dadar", "Panvel"], droppingPoints: ["Mapusa", "Panjim", "Vasco"], hasUpperDeck: true
  },
  {
    id: "b7", name: "Non-AC Seater Express", operator: "Rajdhani Travels",
    type: "Non-AC Seater", rating: 3.8, totalRatings: 890, amenities: ["Water Bottle"],
    departureTime: "06:00", arrivalTime: "11:30", duration: "5h 30m", price: 320,
    seatsAvailable: 30, totalSeats: 48, routeId: "r3", from: "Delhi", to: "Jaipur",
    boardingPoints: ["Kashmere Gate", "Dhaula Kuan"], droppingPoints: ["Sindhi Camp", "Narayan Singh Circle"], hasUpperDeck: false
  },
  {
    id: "b8", name: "Volvo AC Multi-Axle Semi-Sleeper", operator: "Parveen Travels",
    type: "AC Semi-Sleeper", rating: 4.4, totalRatings: 1654, amenities: ["Charging Point", "Blanket", "Reading Light"],
    departureTime: "22:00", arrivalTime: "06:00", duration: "8h 00m", price: 880,
    seatsAvailable: 20, totalSeats: 36, routeId: "r4", from: "Hyderabad", to: "Bangalore",
    boardingPoints: ["Lakdi Ka Pul", "Ameerpet", "Kukatpally"], droppingPoints: ["Majestic", "Silk Board", "Marathahalli"], hasUpperDeck: true
  },
];

export function generateSeats(bus: Bus): Seat[] {
  const seats: Seat[] = [];
  const isSleeper = bus.type.includes("Sleeper");
  const isSemiSleeper = bus.type.includes("Semi-Sleeper");

  const lowerRows = isSleeper ? 8 : 10;
  const cols = isSleeper ? 4 : 5;
  const aisleCol = isSleeper ? 2 : 2;

  let seatNum = 1;

  for (let row = 0; row < lowerRows; row++) {
    for (let col = 0; col < cols; col++) {
      if (col === aisleCol) continue;
      const isBooked = Math.random() < 0.35;
      seats.push({
        id: `s-l-${row}-${col}`,
        number: `L${seatNum}`,
        type: isSleeper ? "sleeper" : isSemiSleeper ? "semi-sleeper" : "seater",
        deck: "lower",
        row,
        col,
        price: bus.price,
        status: isBooked ? "booked" : "available",
        gender: isBooked ? (Math.random() > 0.5 ? "female" : "male") : undefined,
      });
      seatNum++;
    }
  }

  if (bus.hasUpperDeck) {
    const upperRows = isSleeper ? 8 : 6;
    seatNum = 1;
    for (let row = 0; row < upperRows; row++) {
      for (let col = 0; col < cols; col++) {
        if (col === aisleCol) continue;
        const isBooked = Math.random() < 0.4;
        seats.push({
          id: `s-u-${row}-${col}`,
          number: `U${seatNum}`,
          type: isSleeper ? "sleeper" : isSemiSleeper ? "semi-sleeper" : "seater",
          deck: "upper",
          row,
          col,
          price: bus.price + (isSleeper ? -50 : 50),
          status: isBooked ? "booked" : "available",
          gender: isBooked ? (Math.random() > 0.5 ? "female" : "male") : undefined,
        });
        seatNum++;
      }
    }
  }

  return seats;
}

export const mockBookings: Booking[] = [
  {
    id: "bk1", pnr: "PNR2024001", busName: "Volvo Multi-Axle A/C Sleeper", operator: "VRL Travels",
    from: "Mumbai", to: "Goa", date: "2025-03-15", departureTime: "21:00", arrivalTime: "06:30",
    passengers: [{ name: "Rajesh Kumar", age: 32, gender: "male", seatNumber: "L5" }, { name: "Priya Kumar", age: 28, gender: "female", seatNumber: "L6" }],
    totalAmount: 1900, status: "confirmed", paymentMethod: "UPI", bookedAt: "2025-03-10T14:30:00", seatNumbers: ["L5", "L6"]
  },
  {
    id: "bk2", pnr: "PNR2024002", busName: "Scania AC Multi-Axle Seater", operator: "SRS Travels",
    from: "Bangalore", to: "Chennai", date: "2025-03-18", departureTime: "22:30", arrivalTime: "05:00",
    passengers: [{ name: "Amit Sharma", age: 45, gender: "male", seatNumber: "L12" }],
    totalAmount: 750, status: "completed", paymentMethod: "Credit Card", bookedAt: "2025-03-12T09:15:00", seatNumbers: ["L12"]
  },
  {
    id: "bk3", pnr: "PNR2024003", busName: "Mercedes Benz Multi-Axle Semi-Sleeper", operator: "Orange Travels",
    from: "Hyderabad", to: "Bangalore", date: "2025-03-20", departureTime: "20:00", arrivalTime: "04:30",
    passengers: [{ name: "Sneha Reddy", age: 26, gender: "female", seatNumber: "U3" }, { name: "Ravi Teja", age: 30, gender: "male", seatNumber: "U4" }, { name: "Meera Reddy", age: 55, gender: "female", seatNumber: "L2" }],
    totalAmount: 3600, status: "pending", paymentMethod: "Debit Card", bookedAt: "2025-03-14T18:45:00", seatNumbers: ["U3", "U4", "L2"]
  },
  {
    id: "bk4", pnr: "PNR2024004", busName: "Non-AC Seater Express", operator: "Rajdhani Travels",
    from: "Delhi", to: "Jaipur", date: "2025-03-16", departureTime: "06:00", arrivalTime: "11:30",
    passengers: [{ name: "Vikram Singh", age: 38, gender: "male", seatNumber: "L8" }],
    totalAmount: 320, status: "cancelled", paymentMethod: "Net Banking", bookedAt: "2025-03-11T11:00:00", seatNumbers: ["L8"]
  },
  {
    id: "bk5", pnr: "PNR2024005", busName: "Volvo 9600 AC Sleeper", operator: "Paulo Travels",
    from: "Mumbai", to: "Goa", date: "2025-03-22", departureTime: "21:30", arrivalTime: "07:00",
    passengers: [{ name: "Anita Desai", age: 29, gender: "female", seatNumber: "L1" }, { name: "Karan Desai", age: 31, gender: "male", seatNumber: "L2" }],
    totalAmount: 2100, status: "confirmed", paymentMethod: "UPI", bookedAt: "2025-03-15T20:00:00", seatNumbers: ["L1", "L2"]
  },
];

export const popularRoutes = [
  { from: "Mumbai", to: "Goa", price: 900, buses: 45 },
  { from: "Bangalore", to: "Chennai", price: 650, buses: 62 },
  { from: "Delhi", to: "Jaipur", price: 550, buses: 38 },
  { from: "Hyderabad", to: "Bangalore", price: 850, buses: 55 },
  { from: "Mumbai", to: "Pune", price: 350, buses: 120 },
  { from: "Chennai", to: "Coimbatore", price: 700, buses: 40 },
];

export const offers = [
  { code: "FIRST50", discount: "50% OFF", description: "Up to Rs.200 off on first booking", minAmount: 300 },
  { code: "WEEKEND", discount: "Rs.150 OFF", description: "On weekend travel bookings", minAmount: 500 },
  { code: "SUMMER25", discount: "25% OFF", description: "Summer special - up to Rs.300 off", minAmount: 400 },
];
