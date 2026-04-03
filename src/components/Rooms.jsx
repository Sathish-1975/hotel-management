import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus } from 'lucide-react';

export default function Rooms() {
  const [filter, setFilter] = useState('All');
  const [rooms, setRooms] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: '', type: 'Standard', status: 'Available', price: '' });

  const fetchRooms = () => {
    fetch('http://localhost:5000/api/rooms')
      .then(res => res.json())
      .then(data => setRooms(data));
  };
    fetch('http://localhost:5000/api/rooms')
      .then(res => res.json())
  useEffect(() => {
    fetchRooms();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:5000/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    }).then(() => {
      setIsModalOpen(false);
      fetchRooms();
      setFormData({ id: '', type: 'Standard', status: 'Available', price: '' });
    });
  };

  const filteredRooms = filter === 'All' ? rooms : rooms.filter(r => r.status === filter);

  return (
    <div className="animate-fade-in">
      <div className="top-bar">
        <h1 className="page-title">Room Management</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} />
          <span>Add Room</span>
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div className="search-bar" style={{ flex: 1 }}>
            <Search size={18} color="var(--text-muted)" />
            <input type="text" placeholder="Search room number or type..." />
          </div>
          
          <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            {['All', 'Available', 'Occupied', 'Cleaning', 'Maintenance'].map(status => (
              <button 
                key={status}
                onClick={() => setFilter(status)}
                style={{
                  background: filter === status ? 'rgba(255,255,255,0.1)' : 'transparent',
                  border: 'none',
                  color: filter === status ? '#fff' : 'var(--text-muted)',
                  padding: '8px 16px',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  fontWeight: filter === status ? '600' : '500',
                  transition: 'var(--transition)'
                }}
              >
                {status}
              </button>
            ))}
          </div>
          
          <button className="btn btn-secondary" style={{ padding: '12px' }}>
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {filteredRooms.map(room => (
          <div key={room.id} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', transition: 'var(--transition)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{room.id}</h3>
                <span style={{ color: 'var(--text-secondary)' }}>{room.type}</span>
              </div>
              <span className={`badge ${room.statusClass}`}>{room.status}</span>
            </div>
            
            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Per Night</span>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)' }}>${room.price}</div>
              </div>
              <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                Manage
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel animate-fade-in" style={{ padding: '32px', width: '400px', background: 'var(--bg-color)' }}>
            <h2 style={{ marginBottom: '24px' }}>Add New Room</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input type="number" placeholder="Room Number (e.g. 504)" value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: '#fff' }} required />
              
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color-alt)', color: '#fff' }}>
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Suite">Suite</option>
                <option value="Ocean View">Ocean View</option>
                <option value="Penthouse">Penthouse</option>
              </select>

              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color-alt)', color: '#fff' }}>
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Maintenance">Maintenance</option>
              </select>

              <input type="number" placeholder="Price Per Night ($)" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: '#fff' }} required />
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Room</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
