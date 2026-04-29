import React from 'react';
import { X } from 'lucide-react';

/**
 * Window - Ultra Basic
 */
const Window = ({ children, title, icon: Icon, onClose, accentColor }) => {
    return (
        <div className="window-container" style={{ position: 'absolute', top: '100px', left: '100px', borderColor: accentColor }}>
            <div className="window-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {Icon && <Icon size={16} />}
                    <span>{title}</span>
                </div>
                <button onClick={onClose} className="window-close-btn">
                    <X size={16} />
                </button>
            </div>

            <div className="window-content">
                {children}
            </div>
        </div>
    );
};

export default Window;
