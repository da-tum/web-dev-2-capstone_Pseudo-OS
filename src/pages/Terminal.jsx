import React, { useState, useRef, useEffect } from 'react';
import OSWindow from '../components/OSWindow';
import { useFileSystem } from '../context/FileSystemContext';

const Terminal = () => {
  const [history, setHistory] = useState([
    'WebOS Terminal [v1.0]',
    'Type "help" to see all commands.',
    ''
  ]);
  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState('/');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const bottomRef = useRef(null);
  const { ls, mkdir, writeFile, readFile, rm, resolvePath, isDir, getNode } = useFileSystem();

  useEffect(function () {
    console.warn('useEffect is running')
    console.log(localStorage.getItem('webos-username'))
    console.log(bottomRef.current)
    console.log(history)
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  function print(lines) {
    var arr = Array.isArray(lines) ? lines : [lines];
    setHistory(function (prev) { return prev.concat(arr); });
  }

  var promptStr = cwd + ' $';

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      var raw = input.trim();
      setCmdHistory(function (prev) { return [raw].concat(prev); });
      setHistoryIndex(-1);
      runCommand(raw);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      var nextIndex = historyIndex + 1;
      if (nextIndex < cmdHistory.length) {
        setHistoryIndex(nextIndex);
        setInput(cmdHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      var prevIndex = historyIndex - 1;
      if (prevIndex >= 0) {
        setHistoryIndex(prevIndex);
        setInput(cmdHistory[prevIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  }

  function runCommand(raw) {
    if (!raw) return;

    var parts = raw.split(' ');
    var cmd = parts[0];
    var arg1 = parts[1];
    var rest = parts.slice(1).join(' ');

    print(promptStr + ' ' + raw);

    if (cmd === 'help') {
      print([
        'Commands:',
        '  ls            – list files in current folder',
        '  pwd           – show current path',
        '  cd <name>     – go into a folder  (cd .. to go back)',
        '  mkdir <name>  – create a new folder',
        '  touch <name>  – create an empty file',
        '  cat <name>    – read a file',
        '  rm <name>     – delete a file or folder',
        '  whoami        – show username',
        '  echo <text>   – print text',
        '  clear         – clear screen',
      ]);
    } else if (cmd === 'pwd') {
      print(cwd);
    } else if (cmd === 'ls') {
      var lsResult = ls(cwd);
      if (lsResult.error) {
        print(lsResult.error);
      } else if (lsResult.result.length === 0) {
        print('(empty folder)');
      } else {
        var entries = lsResult.result.map(function (name) {
          var childPath = cwd === '/' ? '/' + name : cwd + '/' + name;
          var node = getNode(childPath);
          if (node && node.type === 'folder') return name + '/';
          return name;
        });
        print(entries.join('   '));
      }
    } else if (cmd === 'cd') {
      var target = arg1 || '/';
      var newPath = resolvePath(cwd, target);
      if (isDir(newPath)) {
        setCwd(newPath);
      } else {
        print('cd: no such directory: ' + target);
      }
    } else if (cmd === 'mkdir') {
      if (!arg1) {
        print('Usage: mkdir <folder-name>');
      } else {
        var mkResult = mkdir(cwd, arg1);
        if (mkResult.error) print(mkResult.error);
        else print('Created folder: ' + arg1);
      }
    } else if (cmd === 'touch') {
      if (!arg1) {
        print('Usage: touch <file-name>');
      } else {
        var touchResult = writeFile(cwd, arg1, '');
        if (touchResult.error) print(touchResult.error);
        else print('Created file: ' + arg1);
      }
    } else if (cmd === 'cat') {
      if (!arg1) {
        print('Usage: cat <file-name>');
      } else {
        var filePath = resolvePath(cwd, arg1);
        var catResult = readFile(filePath);
        if (catResult.error) print(catResult.error);
        else print(catResult.result || '(empty file)');
      }
    } else if (cmd === 'rm') {
      if (!arg1) {
        print('Usage: rm <name>');
      } else {
        var rmResult = rm(cwd, arg1);
        if (rmResult.error) print(rmResult.error);
        else print('Removed: ' + arg1);
      }
    } else if (cmd === 'whoami') {
      print(localStorage.getItem('webos-username') || 'user');
    } else if (cmd === 'echo') {
      print(rest);
    } else if (cmd === 'clear') {
      setHistory([]);
      return;
    } else if (cmd !== '') {
      print(cmd + ': command not found. Type "help" for help.');
    }

    print('');
  }

  return (
    <OSWindow title="Terminal" width="clamp(320px, 95vw, 680px)" height="clamp(350px, 80vh, 430px)">
      <div style={{ background: '#1a1a2e', height: '100%', display: 'flex', flexDirection: 'column', borderRadius: '0 0 8px 8px', overflow: 'hidden' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', fontFamily: "'Consolas', 'Courier New', monospace", fontSize: '13px', color: '#e2e8f0', lineHeight: '1.8' }}>
          {history.map(function (line, i) {
            return <div key={i} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{line}</div>;
          })}
          <div ref={bottomRef} />
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'Consolas', 'Courier New', monospace", fontSize: '13px' }}>
          <span style={{ color: '#4ade80', flexShrink: 0 }}>{promptStr}</span>
          <input
            autoFocus
            type="text"
            value={input}
            onChange={function (e) { setInput(e.target.value); }}
            onKeyDown={handleKeyDown}
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#f8fafc', fontFamily: 'inherit', fontSize: 'inherit' }}
            spellCheck={false}
          />
        </div>
      </div>
    </OSWindow>
  );
};

export default Terminal;
