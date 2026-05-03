import React, { createContext, useState, useContext } from 'react';

const FileSystemContext = createContext();

export const useFileSystem = () => useContext(FileSystemContext);

const initialFS = {
  '/': { type: 'folder', children: ['Desktop', 'Documents', 'Pictures', 'Downloads'] },
  '/Desktop': { type: 'folder', children: ['welcome.txt', 'readme.md'] },
  '/Desktop/welcome.txt': { type: 'file', content: 'Welcome to WebOS!\nThis is your Desktop folder.' },
  '/Desktop/readme.md': { type: 'file', content: '# WebOS Capstone\n\nBuilt with React + Vanilla CSS.\n\nApps: File Explorer, Terminal, Notes, Weather, Calculator.' },
  '/Documents': { type: 'folder', children: ['assignment.txt', 'notes.txt'] },
  '/Documents/assignment.txt': { type: 'file', content: 'Capstone Project — Advanced JavaScript\n\nUnit 1: DOM Manipulation\nUnit 2: Async JS & Storage\nUnit 3: React Fundamentals\nUnit 4: Hooks, Routing & APIs' },
  '/Documents/notes.txt': { type: 'file', content: 'My study notes go here...' },
  '/Pictures': { type: 'folder', children: [] },
  '/Downloads': { type: 'folder', children: [] }
};

export const FileSystemProvider = ({ children }) => {
  const [fs, setFs] = useState(initialFS);

  const resolvePath = (currentPath, target) => {
    if (!target || target === '~') return '/';
    if (target.startsWith('/')) return target;
    if (target === '..') {
      const parts = currentPath.split('/').filter(function (p) { return p !== ''; });
      parts.pop();
      if (parts.length === 0) return '/';
      return '/' + parts.join('/');
    }
    if (currentPath === '/') return '/' + target;
    return currentPath + '/' + target;
  };

  const isDir = (path) => {
    return fs[path] !== undefined && fs[path].type === 'folder';
  };

  const getNode = (path) => {
    if (fs[path]) return fs[path];
    return null;
  };

  const ls = (path) => {
    const node = fs[path];
    if (!node) return { error: 'No such directory: ' + path };
    if (node.type === 'file') return { error: path + ' is not a directory' };
    return { result: node.children };
  };

  const mkdir = (parentPath, name) => {
    const newPath = resolvePath(parentPath, name);
    if (fs[newPath]) return { error: 'Already exists: ' + name };
    if (!fs[parentPath]) return { error: 'No such directory: ' + parentPath };

    setFs(function (prev) {
      const next = Object.assign({}, prev);
      next[parentPath] = { type: 'folder', children: prev[parentPath].children.concat([name]) };
      next[newPath] = { type: 'folder', children: [] };
      return next;
    });
    return { result: '' };
  };

  const writeFile = (parentPath, name, content) => {
    const filePath = resolvePath(parentPath, name);
    if (!fs[parentPath]) return { error: 'No such directory: ' + parentPath };
    const alreadyExists = fs[parentPath].children.indexOf(name) !== -1;

    setFs(function (prev) {
      const next = Object.assign({}, prev);
      if (!alreadyExists) {
        next[parentPath] = { type: 'folder', children: prev[parentPath].children.concat([name]) };
      }
      next[filePath] = { type: 'file', content: content };
      return next;
    });
    return { result: '' };
  };

  const readFile = (path) => {
    const node = fs[path];
    if (!node) return { error: 'No such file: ' + path };
    if (node.type === 'folder') return { error: path + ' is a directory' };
    return { result: node.content };
  };

  const rm = (parentPath, name) => {
    const targetPath = resolvePath(parentPath, name);
    if (!fs[targetPath]) return { error: 'No such file or directory: ' + name };

    setFs(function (prev) {
      const next = Object.assign({}, prev);
      delete next[targetPath];
      next[parentPath] = {
        type: 'folder',
        children: prev[parentPath].children.filter(function (c) { return c !== name; })
      };
      return next;
    });
    return { result: '' };
  };

  return (
    <FileSystemContext.Provider value={{ fs, ls, mkdir, writeFile, readFile, rm, resolvePath, isDir, getNode }}>
      {children}
    </FileSystemContext.Provider>
  );
};
