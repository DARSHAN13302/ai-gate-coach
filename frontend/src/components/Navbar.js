import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiBarChart2, FiBook, FiClipboard, FiFileText, FiBookOpen, FiZap, FiMessageCircle } from 'react-icons/fi';

const Navbar = ({ setTab }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: FiHome },
    { path: '/dashboard', label: 'Dashboard', icon: FiBarChart2 },
    { path: '/syllabus', label: 'Syllabus', icon: FiBook },
    { path: '/practice', label: 'Practice', icon: FiClipboard },
    { path: '/pyq', label: 'PYQ', icon: FiFileText },
    { path: '/mocktest', label: 'Mock Test', icon: FiBookOpen },
    { path: '/formulabook', label: 'Formula Book', icon: FiBook },
    { path: '/speed', label: 'Speed Training', icon: FiZap },
    { path: '/tutor', label: 'AI Tutor', icon: FiMessageCircle },
  ];

  return (
    <nav style={{
      background: '#0B1220',
      borderBottom: '1px solid #23283A',
      padding: '0 20px',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
        overflowX: 'auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 32,
            height: 32,
            background: 'linear-gradient(135deg, #6FB8FF, #6FE8A8)',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            color: '#0B1512',
            fontSize: 16,
          }}>G</div>
          <span style={{ color: '#F1F5F9', fontWeight: 700, fontSize: 16 }}>AI GATE Coach</span>
        </div>

        <div style={{
          display: 'flex',
          gap: 2,
          alignItems: 'center',
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setTab && setTab(item.path)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '8px 12px',
                  color: isActive ? '#6FE8A8' : '#94A3B8',
                  textDecoration: 'none',
                  fontSize: 12,
                  fontWeight: 500,
                  borderRadius: 6,
                  background: isActive ? 'rgba(111, 232, 168, 0.12)' : 'transparent',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;