import React from 'react';
import { Folder, FileText } from 'lucide-react';

/**
 * Explorer - Refined Version
 * Displays items from the global fileSystem.
 */
const Explorer = ({ fileSystem, onLaunchApp }) => {
    
    const handleItemClick = (item) => {
        if (item.type === 'file' && item.name === 'resume.pdf') {
            // Open in browser app
            onLaunchApp('web', { url: item.url });
        }
    }

    return (
        <div style={{ padding: '15px' }}>
            <div style={{ fontSize: '11px', opacity: 0.4, marginBottom: '20px', letterSpacing: '1px' }}>
                LOCAL DISK (C:) / USERS / DESKTOP
            </div>

            <div className="explorer-grid">
                {fileSystem.map((item) => (
                    <div 
                        key={item.name} 
                        className="explorer-item"
                        onClick={() => handleItemClick(item)}
                    >
                        {item.type === 'folder' ? (
                            <Folder size={40} color="#eab308" />
                        ) : (
                            <FileText size={40} color="#3b82f6" />
                        )}
                        <span style={{ fontSize: '12px', marginTop: '8px' }}>{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Explorer;
