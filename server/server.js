const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

const port = 5000;

// Dashboard Stats endpoint
app.get('/api/stats', (req, res) => {
  db.get("SELECT COUNT(*) as total FROM rooms", (err, rowTotal) => {
    db.get("SELECT COUNT(*) as occupied FROM rooms WHERE status='Occupied'", (err, rowOccupied) => {
      let occupancyRate = 0;
      if (rowTotal && rowTotal.total > 0 && rowOccupied) {
         occupancyRate = Math.round((rowOccupied.occupied / rowTotal.total) * 100);
      }
      res.json({
        occupancy: `${occupancyRate}%`,
        revenue: '$124.5k', // Mocked revenue
        checkins: '12',
        revpar: '$186'
      });
    });
  });
});

// Rooms endpoint
app.get('/api/rooms', (req, res) => {
  db.all("SELECT * FROM rooms", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    // Add statusClass mapping for frontend
    const d = rows.map(r => {
      let c = 'success';
      if(r.status==='Occupied') c = 'danger';
      else if(r.status==='Cleaning') c = 'warning';
      else if(r.status==='Maintenance') c = 'primary';
      return {...r, statusClass: c};
    });
    res.json(d);
  });
});

app.post('/api/rooms', (req, res) => {
  const { id, type, status, price } = req.body;
  const stmt = db.prepare("INSERT INTO rooms VALUES (?, ?, ?, ?)");
  stmt.run(id, type, status, price, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id, type, status, price });
  });
  stmt.finalize();
});

// Bookings endpoint
app.get('/api/bookings', (req, res) => {
  db.all("SELECT * FROM bookings", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const d = rows.map(r => {
      let c = 'success';
      if(r.status === 'Pending') c = 'warning';
      else if(r.status === 'In Progress') c = 'primary';
      else if(r.status === 'Cancelled') c = 'danger';
      return {...r, statusClass: c};
    });
    res.json(d);
  });
});

app.post('/api/bookings', (req, res) => {
  const { id, guest, checkIn, checkOut, room, amount, status } = req.body;
  const stmt = db.prepare("INSERT INTO bookings VALUES (?, ?, ?, ?, ?, ?, ?)");
  stmt.run(id, guest, checkIn, checkOut, room, amount, status, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id, guest, checkIn, checkOut, room, amount, status });
  });
  stmt.finalize();
});

// Guests endpoint
app.get('/api/guests', (req, res) => {
  db.all("SELECT * FROM guests", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Recent Bookings (Limit for dashboard)
app.get('/api/bookings/recent', (req, res) => {
  db.all("SELECT * FROM bookings LIMIT 4", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const d = rows.map(r => {
      let c = 'success';
      if(r.status === 'Pending') c = 'warning';
      else if(r.status === 'In Progress') c = 'primary';
      else if(r.status === 'Cancelled') c = 'danger';
      return {...r, statusClass: c};
    });
    res.json(d);
  });
});

app.listen(port, () => {
  console.log(`Backend API running on http://localhost:${port}`);
});
