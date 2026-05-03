import React, { useState } from 'react';
import OSWindow from '../components/OSWindow';
import { useFileSystem } from '../context/FileSystemContext';
import { Folder, FileText, ChevronRight, ChevronLeft, Plus, Trash2, Home, ArrowUp } from 'lucide-react';

const FileExplorer = () => {
  const [cwd, setCwd] = useState('/');
  const [navHistory, setNavHistory] = useState(['/']);
  const [navIndex, setNavIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [openFile, setOpenFile] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [creating, setCreating] = useState(null);
  const [newName, setNewName] = useState('');

  const { ls, mkdir, writeFile, readFile, rm, getNode, resolvePath } = useFileSystem();

  var lsResult = ls(cwd);
  var items = lsResult.result || [];

  function navigate(path) {
    var newHistory = navHistory.slice(0, navIndex + 1).concat([path]);
    setNavHistory(newHistory);
    setNavIndex(newHistory.length - 1);
    setCwd(path);
    setSelected(null);
    setOpenFile(null);
  }

  function goBack() {
    if (navIndex > 0) {
      var prev = navIndex - 1;
      setNavIndex(prev);
      setCwd(navHistory[prev]);
      setSelected(null);
    }
  }

  function goForward() {
    if (navIndex < navHistory.length - 1) {
      var next = navIndex + 1;
      setNavIndex(next);
      setCwd(navHistory[next]);
      setSelected(null);
    }
  }

  function goUp() {
    if (cwd === '/') return;
    var parts = cwd.split('/').filter(function (p) { return p !== ''; });
    parts.pop();
    var parentPath = parts.length === 0 ? '/' : '/' + parts.join('/');
    navigate(parentPath);
  }

  function handleDoubleClick(name) {
    var childPath = resolvePath(cwd, name);
    var node = getNode(childPath);
    if (!node) return;

    if (node.type === 'folder') {
      navigate(childPath);
    } else {
      var readResult = readFile(childPath);
      setOpenFile({ name: name, path: childPath });
      setEditContent(readResult.result || '');
    }
  }

  function handleDelete() {
    if (!selected) return;
    rm(cwd, selected);
    setSelected(null);
  }

  function handleCreate() {
    var name = newName.trim();
    if (!name) return;
    if (creating === 'folder') {
      mkdir(cwd, name);
    } else {
      writeFile(cwd, name, '');
    }
    setCreating(null);
    setNewName('');
  }

  function handleSaveFile() {
    if (!openFile) return;
    var parts = openFile.path.split('/').filter(function (p) { return p !== ''; });
    var fileName = parts.pop();
    var parentDir = parts.length === 0 ? '/' : '/' + parts.join('/');
    writeFile(parentDir, fileName, editContent);
  }

  var breadcrumbs = cwd.split('/').filter(function (p) { return p !== ''; });

  if (openFile) {
    return (
      <OSWindow title={'Editing: ' + openFile.name} width="clamp(300px, 95vw, 640px)" height="clamp(350px, 80vh, 420px)">
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              onClick={function () { setOpenFile(null); }}
              style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}
            >
              <ChevronLeft size={16} /> Back
            </button>
            <button onClick={handleSaveFile} className="btn-primary" style={{ padding: '6px 14px', fontSize: '13px' }}>
              Save
            </button>
          </div>
          <textarea
            value={editContent}
            onChange={function (e) { setEditContent(e.target.value); }}
            style={{ flex: 1, background: 'rgba(0,0,0,0.1)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '12px', color: 'var(--text-primary)', fontFamily: "'Consolas', monospace", fontSize: '13px', resize: 'none', outline: 'none', margin: '0' }}
          />
        </div>
      </OSWindow>
    );
  }

  return (
    <OSWindow title="File Explorer" width="clamp(320px, 95vw, 700px)" height="clamp(400px, 85vh, 460px)">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingBottom: '12px', borderBottom: '1px solid var(--glass-border)', marginBottom: '12px', flexWrap: 'wrap' }}>
          <button onClick={goBack} disabled={navIndex === 0} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', opacity: navIndex === 0 ? 0.3 : 1 }}>
            <ChevronLeft size={18} />
          </button>
          <button onClick={goForward} disabled={navIndex === navHistory.length - 1} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', opacity: navIndex === navHistory.length - 1 ? 0.3 : 1 }}>
            <ChevronRight size={18} />
          </button>
          <button onClick={goUp} disabled={cwd === '/'} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', opacity: cwd === '/' ? 0.3 : 1 }}>
            <ArrowUp size={18} />
          </button>
          <button onClick={function () { navigate('/'); }} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <Home size={18} />
          </button>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', overflowX: 'auto' }}>
            <span onClick={function () { navigate('/'); }} style={{ cursor: 'pointer', color: 'var(--accent-primary)' }}>root</span>
            {breadcrumbs.map(function (part, i) {
              var path = '/' + breadcrumbs.slice(0, i + 1).join('/');
              return (
                <span key={path} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ChevronRight size={12} style={{ opacity: 0.4 }} />
                  <span onClick={function () { navigate(path); }} style={{ cursor: 'pointer', color: 'var(--accent-primary)' }}>{part}</span>
                </span>
              );
            })}
          </div>

          <button onClick={function () { setCreating('folder'); setNewName(''); }}
            style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '6px', color: 'var(--accent-primary)', cursor: 'pointer', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
            <Plus size={14} /> Folder
          </button>
          <button onClick={function () { setCreating('file'); setNewName(''); }}
            style={{ background: 'rgba(234,179,8,0.15)', border: '1px solid rgba(234,179,8,0.3)', borderRadius: '6px', color: '#eab308', cursor: 'pointer', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
            <Plus size={14} /> File
          </button>
          {selected && (
            <button onClick={handleDelete}
              style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '6px', color: '#ef4444', cursor: 'pointer', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
              <Trash2 size={14} /> Delete
            </button>
          )}
        </div>

        {creating && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', opacity: 0.7 }}>New {creating}:</span>
            <input
              autoFocus
              type="text"
              value={newName}
              onChange={function (e) { setNewName(e.target.value); }}
              onKeyDown={function (e) {
                if (e.key === 'Enter') handleCreate();
                if (e.key === 'Escape') setCreating(null);
              }}
              placeholder={creating === 'folder' ? 'folder-name' : 'file.txt'}
              style={{ flex: 1, marginBottom: 0, fontSize: '13px' }}
            />
            <button onClick={handleCreate} className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }}>Create</button>
            <button onClick={function () { setCreating(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '12px' }}>Cancel</button>
          </div>
        )}

        <div style={{ flex: 1, overflowY: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '8px', alignContent: 'start' }}>
          {items.length === 0 && !creating && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.4, padding: '40px', fontSize: '14px' }}>
              This folder is empty
            </div>
          )}
          {items.map(function (name) {
            var childPath = resolvePath(cwd, name);
            var node = getNode(childPath);
            var isFolder = node && node.type === 'folder';
            var isSelected = selected === name;

            return (
              <div
                key={name}
                onClick={function () { setSelected(name); }}
                onDoubleClick={function () { handleDoubleClick(name); }}
                title={'Double-click to ' + (isFolder ? 'open' : 'edit')}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', padding: '10px 6px', borderRadius: '8px', cursor: 'pointer', background: isSelected ? 'rgba(59,130,246,0.2)' : 'transparent', border: isSelected ? '1px solid rgba(59,130,246,0.4)' : '1px solid transparent', transition: 'background 0.15s', userSelect: 'none' }}
              >
                {isFolder
                  ? <Folder size={36} style={{ color: '#f59e0b' }} />
                  : <FileText size={36} style={{ color: '#60a5fa' }} />
                }
                <span style={{ fontSize: '11px', textAlign: 'center', wordBreak: 'break-word', maxWidth: '90px', lineHeight: '1.3' }}>{name}</span>
              </div>
            );
          })}
        </div>

        <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '8px', paddingTop: '8px', fontSize: '11px', opacity: 0.5, display: 'flex', justifyContent: 'space-between' }}>
          <span>{items.length} item{items.length !== 1 ? 's' : ''}</span>
          {selected && <span>{selected} — double-click to open</span>}
        </div>
      </div>
    </OSWindow>
  );
};

export default FileExplorer;
