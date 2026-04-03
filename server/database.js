const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./hotel.db');

db.serialize(() => {
  // Create Rooms table
  db.run(`CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY,
    type TEXT,
    status TEXT,
    price INTEGER
  )`);

  // Create Bookings table
  db.run(`CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    guest TEXT,
    checkIn TEXT,
    checkOut TEXT,
    room TEXT,
    amount TEXT,
    status TEXT
  )`);

  // Create Guests table
  db.run(`CREATE TABLE IF NOT EXISTS guests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT,
    visits INTEGER,
    spent TEXT,
    status TEXT,
    avatar TEXT
  )`);

  // Seed Data (only if empty)
  db.get("SELECT count(*) as count FROM rooms", (err, row) => {
    if (row.count === 0) {
      const stmt = db.prepare("INSERT INTO rooms VALUES (?, ?, ?, ?)");
      const types = ['Standard', 'Deluxe', 'Suite', 'Ocean View'];
      const statuses = ['Available', 'Occupied', 'Cleaning', 'Maintenance'];
      for (let i = 0; i < 12; i++) {
        const type = types[i % types.length];
        const status = i === 1 ? 'Cleaning' : i === 3 ? 'Maintenance' : i % 2 === 0 ? 'Occupied' : 'Available';
        const floor = Math.floor(i / 4) + 1;
        const num = 100 * floor + (i % 4) + 1;
        const price = type === 'Suite' ? 350 : type === 'Deluxe' ? 200 : 120;
        stmt.run(num, type, status, price);
      }
      stmt.finalize();
      console.log('Seeded Rooms table');
    }
  });

  db.get("SELECT count(*) as count FROM bookings", (err, row) => {
    if (row.count === 0) {
      const stmt = db.prepare("INSERT INTO bookings VALUES (?, ?, ?, ?, ?, ?, ?)");
      stmt.run('BK-7921', 'Michael Chen', 'Oct 24, 2023', 'Oct 28, 2023', 'Deluxe Suite', '$850', 'Confirmed');
      stmt.run('BK-7922', 'Sarah Johnson', 'Oct 25, 2023', 'Oct 27, 2023', 'Standard', '$240', 'Pending');
      stmt.run('BK-7923', 'Emma Williams', 'Oct 22, 2023', 'Oct 26, 2023', 'Ocean View', '$540', 'In Progress');
      stmt.run('BK-7924', 'David Smith', 'Oct 28, 2023', 'Nov 02, 2023', 'Penthouse', '$2500', 'Cancelled');
      stmt.finalize();
      console.log('Seeded Bookings table');
    }
  });

  db.get("SELECT count(*) as count FROM guests", (err, row) => {
    if (row.count === 0) {
      const stmt = db.prepare("INSERT INTO guests (name, email, phone, visits, spent, status, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)");
      stmt.run('Michael Chen', 'michael.c@example.com', '+1 (555) 123-4567', 4, '$3,250', 'VIP', 'https://i.pravatar.cc/150?img=11');
      stmt.run('Sarah Johnson', 'sarah.j@example.com', '+1 (555) 987-6543', 1, '$240', 'New', 'https://i.pravatar.cc/150?img=5');
      stmt.run('Emma Williams', 'emma.w@example.com', '+44 7700 900077', 2, '$850', 'Returning', 'https://i.pravatar.cc/150?img=20');
      stmt.run('David Smith', 'david.smith@example.com', '+1 (555) 456-7890', 12, '$12,400', 'Platinum VIP', 'https://i.pravatar.cc/150?img=68');
      stmt.finalize();
      console.log('Seeded Guests table');
    }
  });
});

module.exports = db;
