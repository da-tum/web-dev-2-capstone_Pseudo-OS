import React, { useState, useEffect } from 'react';
import { LayoutGrid } from 'lucide-react';

/**
 * Taskbar - Ultra Basic
 */
const Taskbar = ({ onLaunchApp, appDirectory }) => {
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const [menu, setMenu] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="taskbar-container">
            <button onClick={() => setMenu(!menu)} className="taskbar-button">
                <LayoutGrid size={20} />
            </button>

            {menu && (
                <div className="start-menu" style={{ bottom: '60px', left: '10px' }}>
                    {appDirectory.map(app => (
                        <button key={app.id} onClick={() => { onLaunchApp(app.id); setMenu(false); }} className="start-menu-item">
                            {app.title}
                        </button>
                    ))}
                </div>
            )}

            <div className="taskbar-clock">{time}</div>
        </div>
    );
};

export default Taskbar;
