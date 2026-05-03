# Components: The OS Shell

This document breaks down the components that build the "Shell" of Pseudo-OS.

---

## 1. `src/components/Layout.jsx` (The Shell)
This component is the parent of every other page.

### Line-by-Line Breakdown:
1. `<div className="os-container">`
   - **What**: The root wrapper for the entire OS.
   - **Why**: It sets the `100vh` height and ensures the layout is a flexbox column.

2. `setInterval(function() { setTime(new Date()); }, 1000);`
   - **What**: A timer hook.
   - **Why**: Keeps the clock in the top-right corner ticking in real-time.
   - **Removal Impact**: The clock will freeze at the moment the OS booted.

3. `<Outlet />`
   - **What**: A React Router placeholder.
   - **Why**: This is where the specific "App" (like Calculator or Notes) is rendered. Without this, the OS shell would show up, but no apps would ever load.

4. `<DockIcon ... />`
   - **What**: A sub-component for the dock links.
   - **Implementation**: It uses a `Link` tag from `react-router-dom`.
   - **Replacement**: You could use a standard `<a>` tag, but it would cause a full page refresh, breaking the "OS" illusion.

---

## 2. `src/components/OSWindow.jsx` (The Window Manager)
The most complex part of the UI.

### Line-by-Line Breakdown:
1. `const [position, setPosition] = useState(...)`
   - **What**: State for the window's X and Y coordinates.
   - **Why**: Allows the window to be dragged around the desktop.

2. `handleMouseMove(e) { if (!isDragging) return; ... }`
   - **What**: The drag logic.
   - **Why**: Calculates the difference between the mouse movement and the original mouse click to move the window.
   - **Removal Impact**: Windows become static and cannot be moved.

3. `onMouseDown(e) { if (window.innerWidth < 768) return; ... }`
   - **What**: Drag trigger.
   - **Why**: I added the `window.innerWidth < 768` check to **disable dragging on mobile**. 
   - **Rationale**: On mobile, the window fills the screen, so dragging is unnecessary and often leads to UX glitches.

4. `<div className="window-controls">`
   - **What**: The Red/Yellow/Green buttons.
   - **Why**: Mimics the macOS window style.
   - **Implementation**: The "Close" button (Red) calls `navigate('/desktop')`, which effectively "closes" the app by taking you back to the home screen.

---
*Next: [APPS_EXPLAINED.md](APPS_EXPLAINED.md) - How the individual applications function.*
