const { pool } = require('./db');


const hotels = [
  { name: 'Hotel Sitara Grand', email: 'sitaragrand@nighanetra.in', password: 'Sitara@2026', area: 'LB Nagar', owner: 'Ramesh Rao', phone: '9876543210', rooms: 45 },
  { name: 'Minerva Grand', email: 'minervagrand@nighanetra.in', password: 'Minerva@2026', area: 'Kondapur', owner: 'Suresh Kumar', phone: '9876543211', rooms: 60 },
  { name: 'Sri Sai International', email: 'srisaiinternational@nighanetra.in', password: 'Srisai@2026', area: 'Miyapur', owner: 'Venkat Reddy', phone: '9876543212', rooms: 30 },
  { name: 'Swagath Grand', email: 'swagathgrand@nighanetra.in', password: 'Swagath@2026', area: 'Attapur', owner: 'Kiran Mai', phone: '9876543213', rooms: 55 },
  { name: 'Koti Residency', email: 'kotiresidency@nighanetra.in', password: 'Koti@2026', area: 'Koti', owner: 'Prakash Das', phone: '9876543214', rooms: 40 },
  { name: 'Srinivasa Lodge', email: 'srinivasalodge@nighanetra.in', password: 'Srinivasa@2026', area: 'Dilsukhnagar', owner: 'Laxman Rao', phone: '9876543215', rooms: 25 },
  { name: 'Vijaya Residency', email: 'vijayaresidency@nighanetra.in', password: 'Vijaya@2026', area: 'Kukatpally', owner: 'Vijay Singh', phone: '9876543216', rooms: 50 },
  { name: 'Sudha International', email: 'sudhainternational@nighanetra.in', password: 'Sudha@2026', area: 'Secunderabad', owner: 'Sudha Murthy', phone: '9876543217', rooms: 35 },
  { name: 'Kakatiya Lodge', email: 'kakatiyalodge@nighanetra.in', password: 'Kakatiya@2026', area: 'Ameerpet', owner: 'Krishna Prasad', phone: '9876543218', rooms: 20 },
  { name: 'Manasa Residency', email: 'manasaresidency@nighanetra.in', password: 'Manasa@2026', area: 'Madhapur', owner: 'Manasa Reddy', phone: '9876543219', rooms: 45 },
  { name: 'Sri Venkateswara', email: 'srivenkateswara@nighanetra.in', password: 'Venkat@2026', area: 'Banjara Hills', owner: 'Tirupati Rao', phone: '9876543220', rooms: 65 },
  { name: 'Haritha Palace', email: 'harithapalace@nighanetra.in', password: 'Haritha@2026', area: 'Jubilee Hills', owner: 'Haritha Kumari', phone: '9876543221', rooms: 70 },
  { name: 'Surya Grand', email: 'suryagrand@nighanetra.in', password: 'Surya@2026', area: 'Gachibowli', owner: 'Surya Prakash', phone: '9876543222', rooms: 80 },
  { name: 'Anand Bhavan', email: 'anandbhavan@nighanetra.in', password: 'Anand@2026', area: 'Nampally', owner: 'Anand Sharma', phone: '9876543223', rooms: 25 },
  { name: 'Saibaba Residency', email: 'saibabaresidency@nighanetra.in', password: 'Saibaba@2026', area: 'Chaderghat', owner: 'Sai Baba', phone: '9876543224', rooms: 30 },
  { name: 'Green Fields', email: 'greenfields@nighanetra.in', password: 'Green@2026', area: 'Shamshabad', owner: 'Green Valley Inc', phone: '9876543225', rooms: 50 },
  { name: 'Royal Residency', email: 'royalresidency@nighanetra.in', password: 'Royal@2026', area: 'Tarnaka', owner: 'Royal Kings', phone: '9876543226', rooms: 40 },
  { name: 'Sriram Residency', email: 'sriramresidency@nighanetra.in', password: 'Sriram@2026', area: 'Uppal', owner: 'Ram Das', phone: '9876543227', rooms: 35 },
  { name: 'Deccan Residency', email: 'deccanresidency@nighanetra.in', password: 'Deccan@2026', area: 'Tolichowki', owner: 'Deccan Group', phone: '9876543228', rooms: 60 },
  { name: 'Sri Lakshmi Grand', email: 'srilakshmigrand@nighanetra.in', password: 'Lakshmi@2026', area: 'Mehdipatnam', owner: 'Lakshmi Narayana', phone: '9876543229', rooms: 45 }
];

const flaggedGuest = {
  hotelEmail: 'sitaragrand@nighanetra.in',
  full_name: 'Rajesh Kumar Singh',
  room_number: '201',
  id_type: 'Driving License',
  id_number: 'DL9900112233',
  check_in_date: '2026-04-06',
  check_out_date: '2026-04-09',
  status: 'checked-in',
  phone_number: '9988776655',
  address: '123 Suspect Lane, Unknown City',
  guests_count: 1,
  vehicle_number: 'TS09 X 1234'
};

async function seed() {
  try {
    console.log('Dropping existing tables...');
    await pool.query(`
      DROP TABLE IF EXISTS blockchain_logs CASCADE;
      DROP TABLE IF EXISTS alerts CASCADE;
      DROP TABLE IF EXISTS watchlist CASCADE;
      DROP TABLE IF EXISTS guests CASCADE;
      DROP TABLE IF EXISTS hotels CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
    `);

    console.log('Creating tables...');
    await pool.query(`
      CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL
      );

      CREATE TABLE hotels (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        area VARCHAR(255),
        owner VARCHAR(255),
        phone VARCHAR(50),
        rooms INTEGER,
        email VARCHAR(255)
      );

      CREATE TABLE guests (
        id SERIAL PRIMARY KEY,
        hotel_id INTEGER REFERENCES hotels(id) ON DELETE CASCADE,
        full_name VARCHAR(255) NOT NULL,
        phone_number VARCHAR(50),
        id_type VARCHAR(50),
        id_number VARCHAR(100),
        address TEXT,
        room_number VARCHAR(50),
        guests_count INTEGER,
        vehicle_number VARCHAR(100),
        check_in_date DATE,
        check_out_date DATE,
        status VARCHAR(50),
        blockchain_hash VARCHAR(255),
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE watchlist (
        id SERIAL PRIMARY KEY,
        id_number VARCHAR(100) UNIQUE NOT NULL,
        reason TEXT,
        added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE alerts (
        id SERIAL PRIMARY KEY,
        guest_id INTEGER REFERENCES guests(id) ON DELETE CASCADE,
        hotel_id INTEGER REFERENCES hotels(id) ON DELETE CASCADE,
        id_number VARCHAR(100),
        status VARCHAR(50) DEFAULT 'new',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE blockchain_logs (
        id SERIAL PRIMARY KEY,
        guest_id INTEGER REFERENCES guests(id) ON DELETE CASCADE,
        hash VARCHAR(255),
        network VARCHAR(100) DEFAULT 'Polygon',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('Seeding Watchlist...');
    await pool.query(`
      INSERT INTO watchlist (id_number, reason) VALUES 
      ('DL9900112233', 'Wanted for questioning'),
      ('XYZ123SUSPECT', 'Financial fraud'),
      ('AB0099887766', 'Absconding');
    `);

    console.log('Seeding Users and Hotels...');
    for (const h of hotels) {
      // For demo, we might skip bcrypting passwords to make it easy, or we can bcrypt them.
      // Instructions said "Single login form... system automatically detects role".
      // Let's store plain or hashed. The prompt gives plain passwords. Let's not hash for extreme simplicity in a hackathon, or hash for "realism".
      // Let's use plain text to avoid bcrypt issues, wait, I'll use bcrypt.
      // Actually, I'll just save them plain in this DB and check plain for demo, or hash it.
      const res = await pool.query(
        'INSERT INTO users (email, password, role) VALUES ($1, $2, $3) RETURNING id',
        [h.email, h.password, 'hotel']
      );
      const userId = res.rows[0].id;

      await pool.query(
        'INSERT INTO hotels (user_id, name, area, owner, phone, rooms, email) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [userId, h.name, h.area, h.owner, h.phone, h.rooms, h.email]
      );
    }

    // Police & Admin
    await pool.query('INSERT INTO users (email, password, role) VALUES ($1, $2, $3)', ['police@nighanetra.in', 'Police@2026', 'police']);
    await pool.query('INSERT INTO users (email, password, role) VALUES ($1, $2, $3)', ['admin@nighanetra.in', 'Admin@2026', 'admin']);

    console.log('Seeding Guests...');
    const hotelRows = await pool.query('SELECT id, email FROM hotels');
    const hotelMap = {};
    hotelRows.rows.forEach(r => { hotelMap[r.email] = r.id; });

    let guestCounter = 1;
    for (const h of hotelRows.rows) {
      for (let i = 0; i < 10; i++) {
        const hash = '0x' + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2) + 'A82F9B1D7E6C4F2190AB34EF';
        await pool.query(
          `INSERT INTO guests (hotel_id, full_name, phone_number, id_type, id_number, address, room_number, guests_count, check_in_date, check_out_date, status, blockchain_hash)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
          [
            h.id, 
            'Guest ' + guestCounter, 
            '9900000' + (100 + guestCounter), 
            'Aadhaar', 
            '1234 5678 90' + (10 + i), 
            'Hyderabad', 
            '10' + i, 
            2, 
            '2026-04-01', 
            '2026-04-05', 
            'checked-out',
            hash.substring(0, 34)
          ]
        );
        guestCounter++;
      }
    }

    console.log('Seeding Flagged Guest...');
    const sitaraId = hotelMap[flaggedGuest.hotelEmail];
    const hashFlagged = '0xA82F9B1D7E6C4F2190AB34EF5678CD91';
    const guestRes = await pool.query(
      `INSERT INTO guests (hotel_id, full_name, phone_number, id_type, id_number, address, room_number, guests_count, vehicle_number, check_in_date, check_out_date, status, blockchain_hash)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING id`,
      [sitaraId, flaggedGuest.full_name, flaggedGuest.phone_number, flaggedGuest.id_type, flaggedGuest.id_number, flaggedGuest.address, flaggedGuest.room_number, flaggedGuest.guests_count, flaggedGuest.vehicle_number, flaggedGuest.check_in_date, flaggedGuest.check_out_date, flaggedGuest.status, hashFlagged]
    );

    const flaggedGuestId = guestRes.rows[0].id;
    await pool.query(
      'INSERT INTO alerts (guest_id, hotel_id, id_number) VALUES ($1, $2, $3)',
      [flaggedGuestId, sitaraId, flaggedGuest.id_number]
    );

    console.log('Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
