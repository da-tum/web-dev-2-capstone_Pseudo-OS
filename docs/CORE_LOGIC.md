# Core Logic: Booting the OS

This document explains the entry point and foundational logic of Pseudo-OS.

---

## 1. `src/main.jsx` (The Bootloader)
This is the entry point where the React application is mounted into the DOM.

### Line-by-Line Breakdown:
1. `import React from 'react';`
   - **What**: Imports the React core library.
   - **Why**: Necessary to use JSX and React features.
   - **Removing it**: Compilation error (in older Vite versions) or JSX won't transform correctly.

2. `import ReactDOM from 'react-dom/client';`
   - **What**: Imports the rendering engine for the web.
   - **Why**: Needed to "inject" our React component tree into the `index.html` file.
   - **Replacing it**: You could use `react-native` for mobile or `react-three-fiber` for 3D, but for web, this is the standard.

3. `import App from './App';`
   - **What**: Imports the main application component.
   - **Why**: This is the root of our "OS" UI.

4. `import { ThemeProvider } from './context/ThemeContext';`
   - **What**: Imports the theme wrapper.
   - **Why**: Ensures every component in the OS has access to Light/Dark mode settings immediately on boot.

5. `ReactDOM.createRoot(document.getElementById('root')).render(...)`
   - **What**: Creates the root and renders the component tree.
   - **Implementation**: It looks for a `<div id="root"></div>` in `index.html`.
   - **Removal Impact**: The screen remains blank.

---

## 2. `src/App.jsx` (The Router)
This file defines the paths and "App" associations.

### Line-by-Line Breakdown:
1. `import { Routes, Route, Navigate } from 'react-router-dom';`
   - **What**: Component-based routing tools.
   - **Why**: To manage which "App" is visible. `Navigate` is used for auto-redirecting.

2. `<Route path="/" element={<Layout />}>`
   - **What**: The parent route.
   - **Why**: It uses the `Layout` component as a persistent shell. Removing this would hide the Dock and Top Bar globally.

3. `<Route index element={<Navigate to="/desktop" replace />} />`
   - **What**: The default sub-path.
   - **Why**: If you visit the root URL, it "boots" you directly to the Desktop.

4. `<Route path="app"> ... </Route>`
   - **What**: A route group.
   - **Why**: Organizes all applications under a common `/app/` prefix for better URL structure.

---

## 3. `src/context/ThemeContext.jsx` (Global State)
Manages the OS appearance.

### Line-by-Line Breakdown:
1. `const [theme, setTheme] = useState(...)`
   - **What**: Local state for the current theme.
   - **Implementation**: Initialized by reading `localStorage`.
   - **Why**: So the OS "remembers" your choice even after a refresh.

2. `document.documentElement.setAttribute('data-theme', theme);`
   - **What**: DOM manipulation.
   - **Why**: It injects an attribute into the `<html>` tag. Our CSS uses `[data-theme='dark']` to change variables.
   - **Removal Impact**: Dark mode will stop working because CSS won't know the theme changed.

3. `<ThemeContext.Provider value={{ theme, toggleTheme }}>`
   - **What**: The Context Provider.
   - **Why**: This "broadcasts" the theme and the `toggle` function to every single button and window in the OS.
   - **Replacing it**: You could use Redux, but for a simple theme toggle, Context is lighter and faster.

---
*Next: [UI_SYSTEM.md](UI_SYSTEM.md) - Deep dive into the styling and responsiveness.*
