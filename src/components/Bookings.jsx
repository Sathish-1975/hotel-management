import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function Bookings() {
  const [bookingsData, setBookingsData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ guest: '', room: 'Standard', checkIn: '', checkOut: '', amount: '0' });

  const fetchBookings = () => {
    fetch('http://localhost:5000/api/bookings')
      .then(res => res.json())
      .then(data => setBookingsData(data));
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = 'BK-' + Math.floor(Math.random() * 10000);
    const payload = { id, status: 'Confirmed', ...formData };
    
    fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(() => {
      setIsModalOpen(false);
      fetchBookings();
      setFormData({ guest: '', room: 'Standard', checkIn: '', checkOut: '', amount: '0' });
    });
  };

  return (
    <div className="animate-fade-in">
      <div className="top-bar">
        <h1 className="page-title">Booking Management</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <CalendarIcon size={18} />
          <span>New Reservation</span>
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <h2 style={{ marginBottom: '24px' }}>Upcoming Bookings</h2>
        
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Booking Ref</th>
                <th>Guest Details</th>
                <th>Dates</th>
                <th>Room Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookingsData.map((bk, idx) => (
                <tr key={idx}>
                  <td style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{bk.id}</td>
                  <td>{bk.guest}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span>In: {bk.checkIn}</span>
                      <span>Out: {bk.checkOut}</span>
                    </div>
                  </td>
                  <td>{bk.room}</td>
                  <td style={{ fontWeight: '600' }}>{bk.amount}</td>
                  <td>
                    <span className={`badge ${bk.statusClass}`}>{bk.status}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                       <button style={{ background: 'none', border: 'none', color: 'var(--success)', cursor: 'pointer', opacity: 0.8 }}><CheckCircle size={20} /></button>
                       <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', opacity: 0.8 }}><Clock size={20} /></button>
                       <button style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', opacity: 0.8 }}><XCircle size={20} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel animate-fade-in" style={{ padding: '32px', width: '400px', background: 'var(--bg-color)' }}>
            <h2 style={{ marginBottom: '24px' }}>New Reservation</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input type="text" placeholder="Guest Name" value={formData.guest} onChange={e => setFormData({...formData, guest: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: '#fff' }} required />
              <select value={formData.room} onChange={e => setFormData({...formData, room: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color-alt)', color: '#fff' }}>
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Suite">Suite</option>
                <option value="Ocean View">Ocean View</option>
              </select>
              <div style={{ display: 'flex', gap: '12px' }}>
                <input type="text" placeholder="Check In (e.g. Oct 24)" value={formData.checkIn} onChange={e => setFormData({...formData, checkIn: e.target.value})} style={{ width: '50%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: '#fff' }} required />
                <input type="text" placeholder="Check Out (e.g. Oct 28)" value={formData.checkOut} onChange={e => setFormData({...formData, checkOut: e.target.value})} style={{ width: '50%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: '#fff' }} required />
              </div>
              <input type="text" placeholder="Amount (e.g. $250)" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: '#fff' }} required />
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
