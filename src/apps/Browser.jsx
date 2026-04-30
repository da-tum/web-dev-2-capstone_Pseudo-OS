import React, { useState, useEffect } from 'react';
import { Globe, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Browser - Refined Version
 * Supports a URL bar and an iframe.
 */
const Browser = ({ params }) => {
    // We use params.url if provided (e.g. from the resume icon)
    const initialUrl = params?.url || 'https://www.google.com/search?igu=1';
    const [url, setUrl] = useState(initialUrl);
    const [input, setInput] = useState(initialUrl);

    // Update if params change
    useEffect(() => {
        if (params?.url) {
            setUrl(params.url);
            setInput(params.url);
        }
    }, [params]);

    const handleGo = (e) => {
        if (e.key === 'Enter') {
            let target = input;
            if (!target.startsWith('http') && !target.startsWith('/')) {
                target = 'https://' + target;
            }
            setUrl(target);
        }
    }

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#fff' }}>
            {/* Toolbar */}
            <div style={{ padding: '8px', background: '#f1f3f4', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #ddd' }}>
                <div style={{ display: 'flex', gap: '10px', color: '#5f6368' }}>
                    <ChevronLeft size={18} />
                    <ChevronRight size={18} />
                    <RotateCcw size={18} onClick={() => setUrl(url)} style={{ cursor: 'pointer' }} />
                </div>
                
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: '#fff', borderRadius: '20px', padding: '4px 15px', border: '1px solid #dfe1e5' }}>
                    <Globe size={14} color="#5f6368" style={{ marginRight: '10px' }} />
                    <input 
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={handleGo}
                        style={{ border: 'none', outline: 'none', width: '100%', fontSize: '13px' }}
                    />
                </div>
            </div>

            {/* Content Area */}
            <iframe 
                src={url}
                title="Browser View"
                style={{ flex: 1, border: 'none' }}
            />
        </div>
    );
};

export default Browser;
