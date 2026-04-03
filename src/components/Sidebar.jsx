import React from 'react';
import { LayoutDashboard, BedDouble, CalendarDays, Users, Settings, LogOut, Hotel } from 'lucide-react';
import clsx from 'clsx';

export default function Sidebar({ activeTab, setActiveTab, onLogout }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'rooms', label: 'Room Management', icon: BedDouble },
    { id: 'bookings', label: 'Bookings', icon: CalendarDays },
    { id: 'guests', label: 'Guests', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Hotel size={24} />
        </div>
        <span>Oasis<span style={{color: 'var(--primary-color)'}}>Hotel</span></span>
      </div>

      <nav style={{ flex: 1 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={clsx('nav-link', { active: activeTab === item.id })}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>

      <div className="nav-link" style={{ marginTop: 'auto', color: 'var(--danger)' }} onClick={onLogout}>
        <LogOut size={20} />
        <span>Log Out</span>
      </div>
    </aside>
  );
}
