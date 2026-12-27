const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'nighanetra_super_secret_2026';

// ----------------------------------------------------
// IN-MEMORY DATABASE (FOR DEMO/HACKATHON PURPOSES)
// ----------------------------------------------------
const users = [
  { id: 1, email: 'admin@nighanetra.gov.in', password: 'Admin@2026', role: 'admin' },
  { id: 2, email: 'police@nighanetra.gov.in', password: 'Police@2026', role: 'police' },
  { id: 3, email: 'sitaragrand@nighanetra.in', password: 'Sitara@2026', role: 'hotel', hotelId: 'H001' },
  { id: 4, email: 'minervagrand@nighanetra.in', password: 'Minerva@2026', role: 'hotel', hotelId: 'H002' },
  { id: 5, email: 'srisaiinternational@nighanetra.in', password: 'Srisai@2026', role: 'hotel', hotelId: 'H003' },
  { id: 6, email: 'swagathgrand@nighanetra.in', password: 'Swagath@2026', role: 'hotel', hotelId: 'H004' },
  { id: 7, email: 'kotiresidency@nighanetra.in', password: 'Koti@2026', role: 'hotel', hotelId: 'H005' },
  { id: 8, email: 'srinivasalodge@nighanetra.in', password: 'Srinivasa@2026', role: 'hotel', hotelId: 'H006' },
  { id: 9, email: 'vijayaresidency@nighanetra.in', password: 'Vijaya@2026', role: 'hotel', hotelId: 'H007' },
  { id: 10, email: 'sudhainternational@nighanetra.in', password: 'Sudha@2026', role: 'hotel', hotelId: 'H008' },
  { id: 11, email: 'kakatiyalodge@nighanetra.in', password: 'Kakatiya@2026', role: 'hotel', hotelId: 'H009' },
  { id: 12, email: 'manasaresidency@nighanetra.in', password: 'Manasa@2026', role: 'hotel', hotelId: 'H010' },
  { id: 13, email: 'srivenkateswara@nighanetra.in', password: 'Venkat@2026', role: 'hotel', hotelId: 'H011' },
  { id: 14, email: 'harithapalace@nighanetra.in', password: 'Haritha@2026', role: 'hotel', hotelId: 'H012' },
  { id: 15, email: 'suryagrand@nighanetra.in', password: 'Surya@2026', role: 'hotel', hotelId: 'H013' },
  { id: 16, email: 'anandbhavan@nighanetra.in', password: 'Anand@2026', role: 'hotel', hotelId: 'H014' },
  { id: 17, email: 'saibabaresidency@nighanetra.in', password: 'Saibaba@2026', role: 'hotel', hotelId: 'H015' },
  { id: 18, email: 'greenfields@nighanetra.in', password: 'Green@2026', role: 'hotel', hotelId: 'H016' },
  { id: 19, email: 'royalresidency@nighanetra.in', password: 'Royal@2026', role: 'hotel', hotelId: 'H017' },
  { id: 20, email: 'sriramresidency@nighanetra.in', password: 'Sriram@2026', role: 'hotel', hotelId: 'H018' },
  { id: 21, email: 'deccanresidency@nighanetra.in', password: 'Deccan@2026', role: 'hotel', hotelId: 'H019' },
  { id: 22, email: 'srilakshmigrand@nighanetra.in', password: 'Lakshmi@2026', role: 'hotel', hotelId: 'H020' }
];

const hotels = [
  { id: 'H001', name: 'Hotel Sitara Grand', area: 'LB Nagar', owner: 'Ramesh Rao', phone: '9876543210', rooms: 45 },
  { id: 'H002', name: 'Minerva Grand', area: 'Kondapur', owner: 'Suresh Kumar', phone: '9876543211', rooms: 60 },
  { id: 'H003', name: 'Sri Sai International', area: 'Miyapur', owner: 'Venkat Reddy', phone: '9876543212', rooms: 30 },
  { id: 'H004', name: 'Swagath Grand', area: 'Attapur', owner: 'Kiran Mai', phone: '9876543213', rooms: 55 },
  { id: 'H005', name: 'Koti Residency', area: 'Koti', owner: 'Prakash Das', phone: '9876543214', rooms: 40 },
  { id: 'H006', name: 'Srinivasa Lodge', area: 'Dilsukhnagar', owner: 'Laxman Rao', phone: '9876543215', rooms: 25 },
  { id: 'H007', name: 'Vijaya Residency', area: 'Kukatpally', owner: 'Vijay Singh', phone: '9876543216', rooms: 50 },
  { id: 'H008', name: 'Sudha International', area: 'Secunderabad', owner: 'Sudha Murthy', phone: '9876543217', rooms: 35 },
  { id: 'H009', name: 'Kakatiya Lodge', area: 'Ameerpet', owner: 'Krishna Prasad', phone: '9876543218', rooms: 20 },
  { id: 'H010', name: 'Manasa Residency', area: 'Madhapur', owner: 'Manasa Reddy', phone: '9876543219', rooms: 45 },
  { id: 'H011', name: 'Sri Venkateswara', area: 'Banjara Hills', owner: 'Tirupati Rao', phone: '9876543220', rooms: 65 },
  { id: 'H012', name: 'Haritha Palace', area: 'Jubilee Hills', owner: 'Haritha Kumari', phone: '9876543221', rooms: 70 },
  { id: 'H013', name: 'Surya Grand', area: 'Gachibowli', owner: 'Surya Prakash', phone: '9876543222', rooms: 80 },
  { id: 'H014', name: 'Anand Bhavan', area: 'Nampally', owner: 'Anand Sharma', phone: '9876543223', rooms: 25 },
  { id: 'H015', name: 'Saibaba Residency', area: 'Chaderghat', owner: 'Sai Baba', phone: '9876543224', rooms: 30 },
  { id: 'H016', name: 'Green Fields', area: 'Shamshabad', owner: 'Green Valley Inc', phone: '9876543225', rooms: 50 },
  { id: 'H017', name: 'Royal Residency', area: 'Tarnaka', owner: 'Royal Kings', phone: '9876543226', rooms: 40 },
  { id: 'H018', name: 'Sriram Residency', area: 'Uppal', owner: 'Ram Das', phone: '9876543227', rooms: 35 },
  { id: 'H019', name: 'Deccan Residency', area: 'Tolichowki', owner: 'Deccan Group', phone: '9876543228', rooms: 60 },
  { id: 'H020', name: 'Sri Lakshmi Grand', area: 'Mehdipatnam', owner: 'Lakshmi Narayana', phone: '9876543229', rooms: 45 }
];

let guests = [];
try {
  const guestsData = fs.readFileSync(path.join(__dirname, 'demo_guests.json'), 'utf8');
  guests = JSON.parse(guestsData);
  // Add unique id to each guest for mapping
  guests = guests.map((g, idx) => ({ ...g, id: idx + 1, timestamp: g.Timestamp || new Date().toISOString() }));
} catch (err) {
  console.log('No demo_guests.json found, starting with empty records.');
}

const watchlistIds = ['DL9900112233', 'XYZ123SUSPECT', 'AB0099887766'];

let alerts = guests.filter(g => g.Watchlist_Flag).map((g, idx) => ({
  id: idx + 1,
  guest_id: g.id,
  hotel_id: g.Hotel_ID,
  hotel_name: g.Hotel_Name,
  hotel_area: hotels.find(h => h.id === g.Hotel_ID)?.area || 'Unknown',
  full_name: g.Full_Name,
  id_number: g.ID_Number,
  id_type: g.ID_Type,
  phone_number: g.Phone_Number,
  address: g.Home_Address,
  room_number: g.Room_Number,
  check_in_date: g.Check_in_Date,
  created_at: g.timestamp,
  status: 'new'
}));

let alertIdCounter = alerts.length + 1;
let guestIdCounter = guests.length + 1;
// ----------------------------------------------------

// Middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Login Route
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, role: user.role, hotelId: user.hotelId, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, role: user.role });
});

// Hotel Dashboard Stats
app.get('/api/hotel/dashboard', authenticate, (req, res) => {
  if (req.user.role !== 'hotel') return res.status(403).json({ error: 'Forbidden' });
  
  const hotelId = req.user.hotelId;
  const hotelInfo = hotels.find(h => h.id === hotelId);
  const hotelGuests = guests.filter(g => g.Hotel_ID === hotelId);
  const hotelAlerts = alerts.filter(a => a.hotel_id === hotelId);

  res.json({
    hotel: { name: hotelInfo.name, area: hotelInfo.area, owner: hotelInfo.owner, rooms: hotelInfo.rooms },
    stats: {
      total: hotelGuests.length,
      checkedIn: hotelGuests.filter(g => g.Status === 'checked-in').length,
      checkedOut: hotelGuests.filter(g => g.Status === 'checked-out').length,
      alerts: hotelAlerts.length
    },
    recent: hotelGuests.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 10).map(g => ({
      id: g.id,
      full_name: g.Full_Name,
      room_number: g.Room_Number,
      id_number: g.ID_Number,
      status: g.Status,
      blockchain_hash: g.Blockchain_Hash
    }))
  });
});

// Add Guest
app.post('/api/hotel/guests', authenticate, (req, res) => {
  if (req.user.role !== 'hotel') return res.status(403).json({ error: 'Forbidden' });
  
  const data = req.body;
  const isFlagged = watchlistIds.includes(data.id_number);
  const hash = '0x' + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2) + 'A82F9B1D7E6C4F2190AB34EF';
  const hotelInfo = hotels.find(h => h.id === req.user.hotelId);

  const newGuest = {
    id: guestIdCounter++,
    Guest_ID: 'G' + guestIdCounter.toString().padStart(4, '0'),
    Hotel_ID: req.user.hotelId,
    Hotel_Name: hotelInfo.name,
    Full_Name: data.full_name,
    Phone_Number: data.phone_number,
    ID_Type: data.id_type,
    ID_Number: data.id_number,
    Home_Address: data.address,
    Room_Number: data.room_number,
    Check_in_Date: data.check_in_date,
    Check_out_Date: data.check_out_date || null,
    Status: 'checked-in',
    Blockchain_Hash: hash.substring(0, 34),
    Watchlist_Flag: isFlagged,
    timestamp: new Date().toISOString()
  };
  
  guests.unshift(newGuest);

  if (isFlagged) {
    alerts.unshift({
      id: alertIdCounter++,
      guest_id: newGuest.id,
      hotel_id: newGuest.Hotel_ID,
      hotel_name: newGuest.Hotel_Name,
      hotel_area: hotelInfo.area,
      full_name: newGuest.Full_Name,
      id_number: newGuest.ID_Number,
      room_number: newGuest.Room_Number,
      check_in_date: newGuest.Check_in_Date,
      created_at: new Date().toISOString(),
      status: 'new'
    });
  }

  res.json({ success: true, flagged: isFlagged, guest: newGuest });
});

// Hotel Guest Records
app.get('/api/hotel/guests', authenticate, (req, res) => {
  if (req.user.role !== 'hotel') return res.status(403).json({ error: 'Forbidden' });
  const hotelGuests = guests.filter(g => g.Hotel_ID === req.user.hotelId).map(g => ({
    id: g.id,
    full_name: g.Full_Name,
    address: g.Home_Address,
    phone_number: g.Phone_Number,
    id_type: g.ID_Type,
    id_number: g.ID_Number,
    room_number: g.Room_Number,
    check_in_date: g.Check_in_Date,
    check_out_date: g.Check_out_Date,
    status: g.Status,
    blockchain_hash: g.Blockchain_Hash
  }));
  res.json(hotelGuests);
});

// Police Search API
app.get('/api/police/search', authenticate, (req, res) => {
  if (req.user.role !== 'police' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const { query } = req.query;
  
  let results = guests;
  if (query) {
    const q = query.toLowerCase();
    results = guests.filter(g => 
      g.Full_Name.toLowerCase().includes(q) || 
      g.ID_Number.toLowerCase().includes(q) || 
      g.Phone_Number.includes(q) ||
      g.Hotel_Name.toLowerCase().includes(q)
    );
  }

  res.json(results.slice(0, 100).map(g => ({
    id: g.id,
    full_name: g.Full_Name,
    hotel_name: g.Hotel_Name,
    hotel_area: hotels.find(h => h.id === g.Hotel_ID)?.area || '',
    room_number: g.Room_Number,
    status: g.Status,
    blockchain_hash: g.Blockchain_Hash,
    isFlagged: g.Watchlist_Flag
  })));
});

// Police Alerts
app.get('/api/police/alerts', authenticate, (req, res) => {
  if (req.user.role !== 'police' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  res.json(alerts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
});

// Admin Stats
app.get('/api/admin/stats', authenticate, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  res.json({
    hotels: hotels.length,
    records: guests.length,
    checkedIn: guests.filter(g => g.Status === 'checked-in').length,
    alerts: alerts.length
  });
});

// Admin All Hotels
app.get('/api/admin/hotels', authenticate, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'police') return res.status(403).json({ error: 'Forbidden' });
  const hotelStats = hotels.map(h => {
    const hGuests = guests.filter(g => g.Hotel_ID === h.id);
    return {
      ...h,
      total_records: hGuests.length,
      active_guests: hGuests.filter(g => g.Status === 'checked-in').length
    };
  });
  res.json(hotelStats);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
