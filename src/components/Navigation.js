import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: '🏠', label: 'Accueil' },
    { path: '/feeding', icon: '🍼', label: 'Repas' },
    { path: '/sleep', icon: '😴', label: 'Sommeil' },
    { path: '/diaper', icon: '👶', label: 'Couches' },
    { path: '/statistics', icon: '📊', label: 'Stats' },
    { path: '/settings', icon: '⚙️', label: 'Config' }

  ];

  return (
    <nav className="bottom-navigation">
      {navItems.map(item => (
        <button
          key={item.path}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default Navigation;

