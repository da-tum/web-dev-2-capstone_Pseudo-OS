import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, FileText, Cloud, Settings, FolderOpen, Terminal as TerminalIcon } from 'lucide-react';

const Desktop = () => {
  const [userName] = useState(function() {
    return localStorage.getItem('webos-username') || 'USER';
  });
  const [time, setTime] = useState(new Date());

  useEffect(function() {
    var timer = setInterval(function() {
      setTime(new Date());
    }, 1000);
    return function() { clearInterval(timer); };
  }, []);

  const apps = [
    { id: 'files', name: 'Files', icon: <FolderOpen size={32} />, color: '#f59e0b' },
    { id: 'notes', name: 'Notes', icon: <FileText size={32} />, color: '#22c55e' },
    { id: 'calculator', name: 'Calculator', icon: <Calculator size={32} />, color: '#f97316' },
    { id: 'weather', name: 'Weather', icon: <Cloud size={32} />, color: '#0ea5e9' },
    { id: 'terminal', name: 'Terminal', icon: <TerminalIcon size={32} />, color: '#10b981' },
    { id: 'settings', name: 'Settings', icon: <Settings size={32} />, color: '#64748b' },
  ];

  function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  return (
    <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px', userSelect: 'none' }}>
        <h1 style={{ fontSize: '110px', fontWeight: '800', margin: '0', opacity: 0.9, lineHeight: 1 }}>
          {formatTime(time)}
        </h1>
        <p style={{ fontSize: '22px', opacity: 0.5, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '4px', marginTop: '10px' }}>
          Welcome back, {userName}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '30px' }}>
        {apps.map(function(app) {
          return (
            <Link
              key={app.id}
              to={'/app/' + app.id}
              style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', transition: 'transform 0.2s' }}
              onMouseOver={function(e) { e.currentTarget.style.transform = 'scale(1.12)'; }}
              onMouseOut={function(e) { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <div style={{ backgroundColor: app.color, width: '72px', height: '72px', borderRadius: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.25)' }}>
                {app.icon}
              </div>
              <span style={{ fontSize: '13px', fontWeight: '500', opacity: 0.7 }}>{app.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Desktop;
