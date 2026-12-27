const fs = require('fs');

const hotels = [
  { id: 'H001', name: 'Hotel Sitara Grand' },
  { id: 'H002', name: 'Minerva Grand' },
  { id: 'H003', name: 'Sri Sai International' },
  { id: 'H004', name: 'Swagath Grand' },
  { id: 'H005', name: 'Koti Residency' },
  { id: 'H006', name: 'Srinivasa Lodge' },
  { id: 'H007', name: 'Vijaya Residency' },
  { id: 'H008', name: 'Sudha International' },
  { id: 'H009', name: 'Kakatiya Lodge' },
  { id: 'H010', name: 'Manasa Residency' },
  { id: 'H011', name: 'Sri Venkateswara' },
  { id: 'H012', name: 'Haritha Palace' },
  { id: 'H013', name: 'Surya Grand' },
  { id: 'H014', name: 'Anand Bhavan' },
  { id: 'H015', name: 'Saibaba Residency' },
  { id: 'H016', name: 'Green Fields' },
  { id: 'H017', name: 'Royal Residency' },
  { id: 'H018', name: 'Sriram Residency' },
  { id: 'H019', name: 'Deccan Residency' },
  { id: 'H020', name: 'Sri Lakshmi Grand' }
];

const indianFirstNamesM = ['Aarav', 'Vihaan', 'Vivaan', 'Ananya', 'Diya', 'Advik', 'Kabir', 'Ansh', 'Arjun', 'Sai', 'Krishna', 'Ishaan', 'Shaurya', 'Atharv', 'Rishabh', 'Rajesh', 'Suresh', 'Ramesh', 'Karthik', 'Naveen'];
const indianFirstNamesF = ['Saanvi', 'Aadhya', 'Kiara', 'Diya', 'Pari', 'Ananya', 'Navya', 'Kavya', 'Sneha', 'Priya', 'Pooja', 'Neha', 'Lakshmi', 'Sushma', 'Swathi', 'Ramya', 'Keerthi', 'Bhavani', 'Manasa', 'Divya'];
const indianLastNames = ['Reddy', 'Rao', 'Kumar', 'Singh', 'Sharma', 'Patil', 'Deshmukh', 'Naidu', 'Yadav', 'Gupta', 'Iyer', 'Menon', 'Nair', 'Das', 'Goud', 'Chary', 'Varma', 'Babu'];

const cities = [
  { city: 'Hyderabad', state: 'Telangana', pin: '500001' },
  { city: 'Warangal', state: 'Telangana', pin: '506001' },
  { city: 'Nizamabad', state: 'Telangana', pin: '503001' },
  { city: 'Karimnagar', state: 'Telangana', pin: '505001' },
  { city: 'Khammam', state: 'Telangana', pin: '507001' },
  { city: 'Vijayawada', state: 'Andhra Pradesh', pin: '520001' },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', pin: '530001' },
  { city: 'Bengaluru', state: 'Karnataka', pin: '560001' },
  { city: 'Chennai', state: 'Tamil Nadu', pin: '600001' },
  { city: 'Mumbai', state: 'Maharashtra', pin: '400001' }
];

const idTypes = ['Aadhaar', 'Passport', 'Voter ID', 'Driving License'];

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomItem(arr) {
  return arr[getRandomInt(0, arr.length - 1)];
}

function generateIdNumber(type) {
  if (type === 'Aadhaar') return getRandomInt(1000, 9999) + ' ' + getRandomInt(1000, 9999) + ' ' + getRandomInt(1000, 9999);
  if (type === 'Passport') return 'P' + getRandomInt(1000000, 9999999);
  if (type === 'Voter ID') return 'TG/' + getRandomInt(10, 99) + '/' + getRandomInt(100, 999) + '/' + getRandomInt(100000, 999999);
  if (type === 'Driving License') return 'TS092026' + getRandomInt(1000000, 9999999);
  return 'UNKNOWN';
}

function generateHash() {
  const chars = '0123456789ABCDEF';
  let hash = '0x';
  for(let i = 0; i < 32; i++) {
    hash += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return hash;
}

const records = [];
let guestIdCounter = 1;

for (let i = 0; i < hotels.length; i++) {
  const hotel = hotels[i];
  
  for (let j = 0; j < 10; j++) {
    const isFlaggedGuest = (hotel.id === 'H001' && j === 0);
    
    let gender = getRandomItem(['Male', 'Female']);
    let firstName = gender === 'Male' ? getRandomItem(indianFirstNamesM) : getRandomItem(indianFirstNamesF);
    let lastName = getRandomItem(indianLastNames);
    
    let fullName = firstName + ' ' + lastName;
    let age = getRandomInt(18, 65);
    let phone = '9' + getRandomInt(100000000, 999999999);
    
    let idType = getRandomItem(idTypes);
    let idNumber = generateIdNumber(idType);
    
    let location = getRandomItem(cities);
    
    let checkInDay = getRandomInt(1, 25);
    let duration = getRandomInt(1, 5);
    let checkInDate = '2026-04-' + checkInDay.toString().padStart(2, '0');
    let checkOutDate = '2026-04-' + (checkInDay + duration).toString().padStart(2, '0');
    
    let status = checkInDay + duration > 15 ? 'checked-in' : 'checked-out';
    
    let room = getRandomInt(1, 5) + '0' + getRandomInt(1, 9);
    
    let isFlagged = false;
    
    if (Math.random() < 0.05 && !isFlaggedGuest) {
      idNumber = getRandomItem(['XYZ123SUSPECT', 'AB0099887766']);
      isFlagged = true;
    }
    
    let record = {
      Guest_ID: 'G' + guestIdCounter.toString().padStart(4, '0'),
      Hotel_ID: hotel.id,
      Hotel_Name: hotel.name,
      Full_Name: fullName,
      Gender: gender,
      Age: age,
      Phone_Number: phone,
      ID_Type: idType,
      ID_Number: idNumber,
      Home_Address: 'Flat ' + getRandomInt(100, 999) + ', ' + getRandomItem(['MG Road', 'Gandhi Nagar', 'Jubilee Hills', 'Banjara Hills', 'Main Road', 'Station Road']),
      City: location.city,
      State: location.state,
      Pincode: location.pin,
      Room_Number: room,
      Number_of_Guests: getRandomInt(1, 4),
      Vehicle_Number: Math.random() > 0.5 ? 'TS' + getRandomInt(10, 99) + ' ' + getRandomItem(['A', 'B', 'C', 'D']) + getRandomItem(['A', 'B', 'C', 'D']) + ' ' + getRandomInt(1000, 9999) : null,
      Check_in_Date: checkInDate,
      Check_out_Date: checkOutDate,
      Status: status,
      Blockchain_Hash: generateHash(),
      Timestamp: checkInDate + 'T10:' + getRandomInt(10, 59) + ':00Z',
      Watchlist_Flag: isFlagged
    };
    
    if (isFlaggedGuest) {
      record = {
        ...record,
        Full_Name: 'Rajesh Kumar Singh',
        Gender: 'Male',
        Room_Number: '201',
        ID_Type: 'Driving License',
        ID_Number: 'DL9900112233',
        Check_in_Date: '2026-04-06',
        Check_out_Date: '2026-04-09',
        Status: 'checked-in',
        Watchlist_Flag: true
      };
    }
    
    records.push(record);
    guestIdCounter++;
  }
}

fs.writeFileSync('backend/demo_guests.json', JSON.stringify(records, null, 2));
console.log('Successfully generated demo_guests.json with 200 records.');
