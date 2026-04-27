import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Desktop from './pages/Desktop';
import Calculator from './pages/Calculator';
import Notes from './pages/Notes';
import Weather from './pages/Weather';
import Settings from './pages/Settings';
import Terminal from './pages/Terminal';
import FileExplorer from './pages/FileExplorer';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/desktop" replace />} />
        <Route path="desktop" element={<Desktop />} />
        <Route path="app">
          <Route path="calculator" element={<Calculator />} />
          <Route path="notes" element={<Notes />} />
          <Route path="weather" element={<Weather />} />
          <Route path="settings" element={<Settings />} />
          <Route path="terminal" element={<Terminal />} />
          <Route path="files" element={<FileExplorer />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/desktop" replace />} />
    </Routes>
  );
}

export default App;
