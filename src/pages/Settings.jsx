import React, { useState } from 'react';
import OSWindow from '../components/OSWindow';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Monitor, Cpu } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <OSWindow title="Settings" width="clamp(300px, 95vw, 500px)" height="clamp(350px, 80vh, 450px)">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        <section>
          <h3 style={{ marginBottom: '12px', opacity: 0.6, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Appearance</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
              <span>Dark Mode</span>
            </div>
            <button
              onClick={toggleTheme}
              style={{ width: '44px', height: '24px', borderRadius: '12px', background: theme === 'dark' ? '#3b82f6' : '#cbd5e1', border: 'none', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
            >
              <div style={{ width: '18px', height: '18px', background: 'white', borderRadius: '50%', position: 'absolute', top: '3px', left: theme === 'dark' ? '23px' : '3px', transition: 'left 0.3s' }}></div>
            </button>
          </div>
        </section>

        <section>
          <h3 style={{ marginBottom: '12px', opacity: 0.6, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>System</h3>
          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', fontSize: '13px', lineHeight: '1.8' }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '6px' }}>
              <Monitor size={16} style={{ opacity: 0.6 }} />
              <span><strong>OS:</strong> WebOS Capstone Edition</span>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Cpu size={16} style={{ opacity: 0.6 }} />
              <span><strong>Engine:</strong> Google V8 (Chromium)</span>
            </div>
          </div>
        </section>

        <section>
          <h3 style={{ marginBottom: '12px', opacity: 0.6, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Profile</h3>
          <input
            type="text"
            placeholder="Change username"
            defaultValue={localStorage.getItem('webos-username') || 'USER'}
            onChange={function (e) { localStorage.setItem('webos-username', e.target.value); }}
          />
          <p style={{ fontSize: '11px', opacity: 0.4, marginTop: '4px' }}>Saved to localStorage — refresh to see on desktop.</p>
        </section>

      </div>
    </OSWindow>
  );
};

export default Settings;
