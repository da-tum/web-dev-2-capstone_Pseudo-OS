import React, { useState } from 'react';

/**
 * Notepad - Ultra Basic
 */
const Notepad = () => {
    const [text, setText] = useState('Type here...');
    return (
        <textarea 
            value={text} 
            onChange={e => setText(e.target.value)} 
            style={{ width: '100%', height: '100%', border: 'none', padding: '10px', outline: 'none' }}
        />
    );
};

export default Notepad;
