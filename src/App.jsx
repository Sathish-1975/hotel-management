import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Rooms from './components/Rooms'
import Bookings from './components/Bookings'
import Guests from './components/Guests'
import Settings from './components/Settings'
import Login from './components/Login'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'rooms':
        return <Rooms />;
      case 'bookings':
        return <Bookings />;
      case 'guests':
        return <Guests />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  if (!isAuthenticated) return <Login onLogin={() => setIsAuthenticated(true)} />;

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={() => setIsAuthenticated(false)} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
