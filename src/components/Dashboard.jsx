import React, { useState, useEffect } from 'react';
import { Users, CreditCard, CalendarCheck, TrendingUp, Search, Bell } from 'lucide-react';

export default function Dashboard({ setActiveTab }) {
  const [statsData, setStatsData] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [roomData, setRoomData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/stats').then(res => res.json()).then(data => setStatsData(data));
    fetch('http://localhost:5000/api/bookings/recent').then(res => res.json()).then(data => setRecentBookings(data));
    fetch('http://localhost:5000/api/rooms').then(res => res.json()).then(data => {
      // Group for availability chart
      const g = { Standard: {t:0,o:0,c:'var(--primary-color)'}, Deluxe: {t:0,o:0,c:'var(--warning)'}, Suite: {t:0,o:0,c:'var(--accent-2)'}, 'Ocean View': {t:0,o:0,c:'var(--success)'}};
      data.forEach(r => {
        if(!g[r.type]) g[r.type] = {t:0,o:0,c:'var(--primary-color)'};
        g[r.type].t++;
        if(r.status === 'Occupied') g[r.type].o++;
      });
      setRoomData(Object.entries(g).map(([type, d]) => ({ type, total: d.t, occupied: d.o, color: d.c})));
    });
  }, []);

  const stats = [
    { label: 'Total Occupancy', value: statsData?.occupancy || '0%', icon: Users, colorClass: 'primary' },
    { label: 'Monthly Revenue', value: statsData?.revenue || '$0', icon: CreditCard, colorClass: 'success' },
    { label: 'Check-ins Today', value: statsData?.checkins || '0', icon: CalendarCheck, colorClass: 'warning' },
    { label: 'RevPAR', value: statsData?.revpar || '$0', icon: TrendingUp, colorClass: 'accent' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="top-bar">
        <h1 className="page-title">Dashboard Overview</h1>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div className="search-bar">
            <Search size={18} color="var(--text-muted)" />
            <input type="text" placeholder="Search bookings, guests..." />
          </div>
          <div style={{ position: 'relative', cursor: 'pointer', padding: '8px' }} onClick={() => setActiveTab('settings')}>
            <Bell size={24} color="var(--text-secondary)" />
            <span style={{
              position: 'absolute', top: '4px', right: '6px', width: '10px', height: '10px', 
              background: 'var(--danger)', borderRadius: '50%', border: '2px solid var(--bg-color)'
            }}></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('settings')}>
            <img src="https://i.pravatar.cc/150?img=68" alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--primary-color)' }} />
          </div>
        </div>
      </div>

      <div className="stat-grid">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass-panel stat-card">
              <div className={`stat-icon ${stat.colorClass}`}>
                <Icon size={24} />
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2>Recent Bookings</h2>
            <button className="btn btn-secondary" onClick={() => setActiveTab('bookings')}>View All</button>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Guest Name</th>
                  <th>Room</th>
                  <th>Dates</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((bk) => (
                  <tr key={bk.id}>
                    <td style={{ color: 'var(--primary-color)', fontWeight: '600' }}>{bk.id}</td>
                    <td>{bk.guest}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{bk.room}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{bk.checkIn} - {bk.checkOut}</td>
                    <td>
                      <span className={`badge ${bk.statusClass}`}>{bk.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          <h2 style={{ marginBottom: '24px' }}>Room Availability</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {roomData.map((room, i) => {
              const percentage = room.total > 0 ? (room.occupied / room.total) * 100 : 0;
              return (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                    <span style={{ fontWeight: 500 }}>{room.type}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{room.occupied} / {room.total}</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${percentage}%`, height: '100%', background: room.color, borderRadius: '4px', boxShadow: `0 0 10px ${room.color}88` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
