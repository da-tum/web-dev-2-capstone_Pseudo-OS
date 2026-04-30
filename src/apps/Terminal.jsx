import React, { useState } from 'react';

/**
 * Terminal - Refined Version
 * Supports: ls, mkdir, rm, cd, help, clear
 */
const Terminal = ({ fileSystem, setFileSystem }) => {
    const [history, setHistory] = useState(['eOs v1.0.0 Terminal', 'Type "help" to see commands']);
    const [input, setInput] = useState('');
    const [dir, setDir] = useState('~');

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const line = input.trim();
            const [cmd, arg] = line.split(' ');
            let out = '';

            // 1. LS - List Files and Folders
            if (cmd === 'ls') {
                out = fileSystem.map(f => f.name).join('    ');
            } 
            // 2. MKDIR - Create Folder
            else if (cmd === 'mkdir') {
                if (arg) {
                    setFileSystem([...fileSystem, { name: arg, type: 'folder' }]);
                    out = `Directory "${arg}" created.`;
                } else out = 'Usage: mkdir <name>';
            }
            // 3. RM - Remove File or Folder
            else if (cmd === 'rm') {
                if (arg) {
                    setFileSystem(fileSystem.filter(f => f.name !== arg));
                    out = `Removed "${arg}".`;
                } else out = 'Usage: rm <name>';
            }
            // 4. CD - Change Directory (Simulated)
            else if (cmd === 'cd') {
                if (!arg || arg === '~') setDir('~');
                else if (arg === '..') setDir('~');
                else {
                    const found = fileSystem.find(f => f.name === arg && f.type === 'folder');
                    if (found) setDir('~/' + arg);
                    else out = `cd: no such directory: ${arg}`;
                }
            }
            // 5. HELP
            else if (cmd === 'help') {
                out = 'Commands: ls, mkdir, rm, cd, clear, help';
            }
            // 6. CLEAR
            else if (cmd === 'clear') {
                setHistory([]); setInput(''); return;
            }
            else out = `Command not found: ${cmd}`;

            setHistory([...history, `${dir} $ ${line}`, out]);
            setInput('');
        }
    };

    return (
        <div style={{ color: '#00ff00', fontFamily: 'monospace', padding: '10px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1, overflowY: 'auto', marginBottom: '10px' }}>
                {history.map((h, i) => <div key={i} style={{ marginBottom: '4px' }}>{h}</div>)}
            </div>
            <div style={{ display: 'flex' }}>
                <span style={{ marginRight: '8px' }}>{dir} $</span>
                <input 
                    autoFocus
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    style={{ background: 'transparent', border: 'none', color: '#00ff00', outline: 'none', flex: 1, fontFamily: 'monospace' }}
                />
            </div>
        </div>
    );
};

export default Terminal;
