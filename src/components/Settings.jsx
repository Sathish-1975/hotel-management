import React, { useState } from 'react';
import { User, Bell, Shield, PaintBucket, Save } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="animate-fade-in">
      <div className="top-bar" style={{ marginBottom: '24px' }}>
        <h1 className="page-title">Hotel Settings</h1>
        <button className="btn btn-primary" onClick={() => alert('Settings Saved Successfully!')}>
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '32px' }}>
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 'profile', icon: User, label: 'Hotel Profile' },
            { id: 'notifications', icon: Bell, label: 'Notifications' },
            { id: 'security', icon: Shield, label: 'Security & Access' },
            { id: 'appearance', icon: PaintBucket, label: 'Appearance' },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
                  background: activeTab === tab.id ? 'var(--gradient-primary)' : 'transparent',
                  color: activeTab === tab.id ? '#fff' : 'var(--text-secondary)',
                  border: 'none', borderRadius: 'var(--radius-md)',
                  cursor: 'pointer', textAlign: 'left', fontWeight: '600', transition: 'var(--transition)'
                }}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="glass-panel" style={{ padding: '32px' }}>
          {activeTab === 'profile' && (
            <div className="animate-fade-in">
              <h2 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Hotel Profile</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Hotel Name</label>
                  <input type="text" defaultValue="Oasis Hotel & Resort" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Contact Email</label>
                  <input type="email" defaultValue="admin@oasishotel.com" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: '1 / -1' }}>
                  <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Business Address</label>
                  <textarea rows="3" defaultValue="123 Ocean Drive, Emerald Coast, FL 32459" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff', resize: 'none', fontFamily: 'inherit' }}></textarea>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="animate-fade-in">
              <h2 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Email Notifications</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {['New Booking Alerts', 'Cancellation Notices', 'Daily Occupancy Reports', 'Maintenance Requests'].map((label, idx) => (
                  <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={idx !== 2} style={{ width: '18px', height: '18px', accentColor: 'var(--primary-color)' }} />
                    <span style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="animate-fade-in">
              <h2 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Security & Access</h2>
              
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--text-primary)' }}>Change Password</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', maxWidth: '400px' }}>
                  <input type="password" placeholder="Current Password" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} />
                  <input type="password" placeholder="New Password" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} />
                  <input type="password" placeholder="Confirm New Password" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} />
                  <button className="btn btn-secondary" style={{ width: 'fit-content', marginTop: '8px' }}>Update Password</button>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--text-primary)' }}>Additional Security</h3>
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', marginBottom: '24px' }}>
                  <input type="checkbox" style={{ width: '18px', height: '18px', accentColor: 'var(--primary-color)' }} />
                  <span style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Enable Two-Factor Authentication (2FA)</span>
                </label>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px' }}>
                  <Shield size={24} color="var(--success)" />
                  <div>
                    <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>Active Session</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Windows PC - Chrome - Last active: Just now</div>
                  </div>
                  <button className="btn btn-secondary" style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: '0.8rem' }}>Log out of all other devices</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="animate-fade-in">
              <h2 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Appearance Settings</h2>
              
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--text-primary)' }}>Theme Preference</h3>
                <div style={{ display: 'flex', gap: '16px', maxWidth: '500px' }}>
                   <div style={{ padding: '24px', border: '2px solid var(--primary-color)', borderRadius: '12px', background: '#0b0f19', color: '#fff', cursor: 'pointer', textAlign: 'center', flex: 1, position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '12px', right: '12px', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary-color)' }}></div>
                     <div style={{ fontWeight: '600', marginBottom: '4px' }}>Premium Dark</div>
                     <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Default applied</span>
                   </div>
                   <div style={{ padding: '24px', border: '1px solid var(--border-color)', borderRadius: '12px', background: '#f8fafc', color: '#0f172a', cursor: 'not-allowed', textAlign: 'center', flex: 1, opacity: 0.5 }}>
                     <div style={{ fontWeight: '600', marginBottom: '4px' }}>Light Mode</div>
                     <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Coming soon</span>
                   </div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--text-primary)' }}>Global Accent Color</h3>
                <div style={{ display: 'flex', gap: '16px' }}>
                  {['var(--primary-color)', 'var(--success)', 'var(--danger)', 'var(--warning)', 'var(--accent-2)'].map((color, i) => (
                    <div key={i} style={{ width: '40px', height: '40px', borderRadius: '50%', background: color, cursor: 'pointer', border: i === 0 ? '3px solid #fff' : 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}></div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
