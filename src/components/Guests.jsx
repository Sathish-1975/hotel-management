import React, { useState, useEffect } from 'react';
import { Mail, Phone, MoreHorizontal } from 'lucide-react';

export default function Guests() {
  const [guests, setGuests] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/guests')
      .then(res => res.json())
      .then(data => setGuests(data));
  }, []);

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Name,Email,Phone,Visits,Spent,Status\n"
      + guests.map(e => `${e.name},${e.email},${e.phone},${e.visits},"${e.spent}",${e.status}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "guests_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in">
      <div className="top-bar">
        <h1 className="page-title">Guest Directory</h1>
        <button className="btn btn-secondary" onClick={handleExport}>Export Data</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {guests.map((guest, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
              <img src={guest.avatar} alt={guest.name} style={{ width: '64px', height: '64px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.1)' }} />
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{guest.name}</h3>
                <span className="badge primary" style={{ fontSize: '0.7rem' }}>{guest.status}</span>
              </div>
              <button style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <MoreHorizontal size={20} />
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Mail size={16} color="var(--primary-color)" />
                {guest.email}
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Phone size={16} color="var(--success)" />
                {guest.phone}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Visits</div>
                <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{guest.visits}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Spent</div>
                <div style={{ fontWeight: '600', color: 'var(--success)' }}>{guest.spent}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
