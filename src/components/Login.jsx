import React, { useState } from 'react';
import { Hotel, Lock, Mail, User } from 'lucide-react';

export default function Login({ onLogin }) {
  const [isSignUP, setIsSignUp] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login wrapper
    onLogin();
  };

  return (
    <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '48px', width: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--gradient-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', boxShadow: 'var(--shadow-glow)' }}>
          <Hotel size={32} color="white" />
        </div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>Oasis<span style={{ color: 'var(--primary-color)' }}>Hotel</span></h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>{isSignUP ? 'Create a new staff account' : 'Sign in to hotel management'}</p>

        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {isSignUP && (
             <div style={{ position: 'relative' }}>
               <User size={18} style={{ position: 'absolute', top: '14px', left: '16px', color: 'var(--text-muted)' }} />
               <input type="text" placeholder="Full Name" style={{ width: '100%', padding: '12px 12px 12px 48px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} required />
             </div>
          )}
          
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', top: '14px', left: '16px', color: 'var(--text-muted)' }} />
            <input type="email" placeholder="Email Address" style={{ width: '100%', padding: '12px 12px 12px 48px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} required />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', top: '14px', left: '16px', color: 'var(--text-muted)' }} />
            <input type="password" placeholder="Password" style={{ width: '100%', padding: '12px 12px 12px 48px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)', color: '#fff' }} required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
            {isSignUP ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          {isSignUP ? 'Already have an account? ' : "Don't have an account? "}
          <span style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '500' }} onClick={() => setIsSignUp(!isSignUP)}>
            {isSignUP ? 'Sign In' : 'Sign Up'}
          </span>
        </div>
      </div>
    </div>
  );
}
