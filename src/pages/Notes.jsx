import React, { useState } from 'react';
import OSWindow from '../components/OSWindow';
import { useFileSystem } from '../context/FileSystemContext';
import { Plus, Trash2, Save, FileText } from 'lucide-react';

const Notes = () => {
  const { ls, readFile, writeFile, rm } = useFileSystem();

  function getDocFiles() {
    var result = ls('/Documents');
    if (!result.result) return [];
    return result.result.filter(function(name) {
      return name.endsWith('.txt') || name.endsWith('.md');
    });
  }

  const [selectedFile, setSelectedFile] = useState(null);
  const [content, setContent] = useState('');
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [saved, setSaved] = useState(true);

  var files = getDocFiles();

  function openFile(name) {
    var result = readFile('/Documents/' + name);
    setSelectedFile(name);
    setContent(result.result || '');
    setSaved(true);
  }

  function saveFile() {
    if (!selectedFile) return;
    writeFile('/Documents', selectedFile, content);
    setSaved(true);
  }

  function createFile() {
    var name = newName.trim();
    if (!name) return;
    if (name.indexOf('.') === -1) name = name + '.txt';
    writeFile('/Documents', name, '');
    setCreating(false);
    setNewName('');
    setSelectedFile(name);
    setContent('');
    setSaved(true);
  }

  function deleteFile(name) {
    rm('/Documents', name);
    if (selectedFile === name) {
      setSelectedFile(null);
      setContent('');
    }
  }

  return (
    <OSWindow title="Notes — /Documents" width="clamp(320px, 95vw, 720px)" height="clamp(400px, 85vh, 480px)">
      <div style={{ display: 'flex', flexDirection: window.innerWidth < 600 ? 'column' : 'row', height: '100%', gap: '15px' }}>

        <div style={{ width: window.innerWidth < 600 ? '100%' : '200px', flexShrink: 0, borderRight: window.innerWidth < 600 ? 'none' : '1px solid var(--glass-border)', borderBottom: window.innerWidth < 600 ? '1px solid var(--glass-border)' : 'none', paddingRight: window.innerWidth < 600 ? '0' : '14px', paddingBottom: window.innerWidth < 600 ? '14px' : '0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button onClick={function() { setCreating(true); setNewName(''); }} className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '13px' }}>
            <Plus size={14} /> New File
          </button>

          {creating && (
            <div>
              <input
                autoFocus
                type="text"
                value={newName}
                onChange={function(e) { setNewName(e.target.value); }}
                onKeyDown={function(e) {
                  if (e.key === 'Enter') createFile();
                  if (e.key === 'Escape') setCreating(false);
                }}
                placeholder="filename.txt"
                style={{ marginBottom: '6px', fontSize: '12px' }}
              />
              <div style={{ display: 'flex', gap: '6px' }}>
                <button onClick={createFile} className="btn-primary" style={{ fontSize: '11px', padding: '4px 8px' }}>Create</button>
                <button onClick={function() { setCreating(false); }} style={{ fontSize: '11px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>Cancel</button>
              </div>
            </div>
          )}

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {files.length === 0 && <div style={{ fontSize: '12px', opacity: 0.4, textAlign: 'center', marginTop: '20px' }}>No files yet</div>}
            {files.map(function(name) {
              return (
                <div
                  key={name}
                  onClick={function() { openFile(name); }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', borderRadius: '8px', background: selectedFile === name ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)', border: selectedFile === name ? '1px solid rgba(59,130,246,0.4)' : '1px solid transparent', cursor: 'pointer', transition: 'all 0.15s' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                    <FileText size={14} style={{ flexShrink: 0, opacity: 0.6 }} />
                    <span style={{ fontSize: '12px', fontWeight: '500', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
                  </div>
                  <button onClick={function(e) { e.stopPropagation(); deleteFile(name); }} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', opacity: 0.6, padding: '0' }}>
                    <Trash2 size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingLeft: window.innerWidth < 600 ? '0' : '16px', gap: '10px', height: '100%', minHeight: '200px' }}>
          {selectedFile ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600', fontSize: '14px' }}>{selectedFile}</span>
                <button onClick={saveFile} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', padding: '6px 12px', opacity: saved ? 0.6 : 1 }}>
                  <Save size={13} /> {saved ? 'Saved' : 'Save'}
                </button>
              </div>
              <textarea
                value={content}
                onChange={function(e) { setContent(e.target.value); setSaved(false); }}
                onKeyDown={function(e) {
                  if (e.ctrlKey && e.key === 's') { e.preventDefault(); saveFile(); }
                }}
                style={{ flex: 1, resize: 'none', background: 'rgba(0,0,0,0.08)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '14px', color: 'var(--text-primary)', fontFamily: "'Consolas', monospace", fontSize: '13px', lineHeight: '1.7', outline: 'none', margin: '0' }}
              />
              <div style={{ fontSize: '11px', opacity: 0.4 }}>
                {content.length} chars · Ctrl+S to save · /Documents/{selectedFile}
              </div>
            </>
          ) : (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.3 }}>
              <FileText size={56} />
              <p style={{ marginTop: '12px' }}>Select or create a file</p>
            </div>
          )}
        </div>

      </div>
    </OSWindow>
  );
};

export default Notes;
