import React, { useState, useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Home, Settings, Cloud, FileText, Terminal as TerminalIcon, Calculator as CalcIcon, FolderOpen } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Layout = () => {
  const { theme } = useTheme();
  const [time, setTime] = useState(new Date());

  useEffect(function () {
    var timer = setInterval(function () {
      setTime(new Date());
    }, 1000);
    return function () { clearInterval(timer); };
  }, []);

  return (
    <div className="os-container">
      <div className="os-background">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
      </div>

      <div className="top-bar">
        <div className="flex-row" style={{ gap: '16px' }}>
          <span style={{ fontWeight: 'bold' }}>Pseudo-OS</span>
          <span style={{ opacity: 0.6 }}>Activities</span>
        </div>
        <div>
          <span style={{ opacity: 0.8 }}>{time.toLocaleString()}</span>
        </div>
      </div>

      <main style={{ flex: 1, position: 'relative', overflow: 'hidden', padding: '20px' }}>
        <Outlet />
      </main>

      <div className="dock-container">
        <div className="dock">
          <DockIcon to="/desktop" icon={<Home size={22} />} label="Home" color="#3b82f6" />
          <DockIcon to="/app/calculator" icon={<CalcIcon size={22} />} label="Calculator" color="#f97316" />
          <DockIcon to="/app/files" icon={<FolderOpen size={22} />} label="Files" color="#f59e0b" />
          <DockIcon to="/app/notes" icon={<FileText size={22} />} label="Notes" color="#22c55e" />
          <DockIcon to="/app/weather" icon={<Cloud size={22} />} label="Weather" color="#0ea5e9" />
          <DockIcon to="/app/terminal" icon={<TerminalIcon size={22} />} label="Terminal" color="#10b981" />
          <DockIcon to="/app/settings" icon={<Settings size={22} />} label="Settings" color="#64748b" />
        </div>
      </div>
    </div>
  );
};

const DockIcon = ({ to, icon, label, color }) => (
  <Link to={to} className="dock-icon" style={{ backgroundColor: color }}>
    {icon}
    <span className="tooltip">{label}</span>
  </Link>
);

export default Layout;
