import React from 'react';
import { Globe } from 'lucide-react';

/**
 * Desktop - Refined Version
 */
const Desktop = ({ onLaunchApp, icons, fileSystem }) => {
    
    // Find the resume file from our shared system
    const resumeFile = fileSystem.find(f => f.name === 'resume.pdf');

    return (
        <div className="desktop-container">
            {/* 1. App Icons */}
            {icons.map((app) => (
                <button key={app.id} onClick={() => onLaunchApp(app.id)} className="desktop-icon-wrapper">
                    <div className="desktop-icon">
                        <app.icon size={28} color="white" strokeWidth={1.5} />
                    </div>
                    <span className="desktop-icon-label">{app.title}</span>
                </button>
            ))}

            {/* 2. Direct File Icons (Like resume.pdf) */}
            {resumeFile && (
                <button 
                    onClick={() => onLaunchApp('web', { url: resumeFile.url })} 
                    className="desktop-icon-wrapper"
                >
                    <div className="desktop-icon" style={{ borderColor: '#3b82f6' }}>
                        <Globe size={28} color="#3b82f6" strokeWidth={1.5} />
                    </div>
                    <span className="desktop-icon-label">{resumeFile.name}</span>
                </button>
            )}
        </div>
    );
};

export default Desktop;
