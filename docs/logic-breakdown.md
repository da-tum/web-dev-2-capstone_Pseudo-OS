# Project Logic Breakdown (Capstone Mastery)

This document explains the inner workings of the **Pseudo-OS** project. It is written to clearly demonstrate how core JavaScript and React concepts from our syllabus (Units 1-4) are applied to build a functional system simulation.

---

## 1. Virtual File System (VFS) Logic
The "hard drive" of our OS isn't a real database; it's a **Virtual File System** managed by React State.

- **Data Structure**: We use a flat object where each key is a file path (e.g., `/Desktop/readme.md`) and each value is an object containing `type` (file/folder) and `content` (for files) or `children` (for folders).
- **Nested Mapping**: To show files inside a folder, we simply look up the folder's `children` array and then find those specific keys in the main object.
- **Path Resolution**: The `resolvePath` function in `FileSystemContext.jsx` handles the ".." logic. It splits the path string by `/`, removes the last part, and joins it back together. This is a great example of **String & Array Manipulation** (Unit 1).

## 2. Terminal & Command Parsing
The Terminal app mimics a Linux/Unix shell. It works by taking a single string of input and "parsing" it.

- **The Split Logic**: When you press Enter, we take the input string and run `.split(' ')`. 
    - `parts[0]` becomes the command (e.g., `mkdir`).
    - `parts[1]` becomes the argument (e.g., the folder name).
- **Execution**: We use a large `if/else if` block to check the command. If it matches `mkdir`, we call the `mkdir` function from our FileSystem Context.
- **History Management**: We use an array of strings called `history` to store everything printed to the screen. Every time a command runs, we "push" new strings into this array, and React re-renders the list using `.map()`.

## 3. Asynchronous Data (Weather App)
The Weather app demonstrates **Async JS & APIs** (Unit 2 & 4).

- **The Fetch Cycle**:
    1.  The `useEffect` hook triggers a `fetchWeather()` function as soon as the app opens.
    2.  We use the browser's `fetch()` API to call the OpenWeatherMap URL.
    3.  Because API calls take time, we use `.then()` blocks to handle the response once it arrives.
    4.  While waiting, we show a "Loading..." spinner using a simple boolean state (`loading`).
- **Error Handling**: If the API key is missing or the network is down, the `.catch()` block catches the error and displays a student-friendly message on the screen.

## 4. Single Page Application (SPA) Routing
Our OS feels like a single desktop, but it uses `react-router-dom` to manage different "views" or "apps."

- **The Route Map**: In `App.jsx`, we define paths like `/app/calculator` or `/app/terminal`.
- **The Layout Component**: We use a `Layout` component that stays on the screen at all times (containing the Top Bar and the Dock). The `<Outlet />` tag is where the specific app (like the Calculator) gets injected based on the URL.
- **Client-Side Navigation**: Clicking an icon in the Dock doesn't refresh the page. Instead, the `Link` component updates the browser's URL bar, and React Router swaps the component instantly.

## 5. Global Theme & Context API
To avoid "Prop Drilling" (passing the theme state through every single component), we use the **Context API** (Unit 4).

- **The Provider**: The `ThemeContext.jsx` wraps the entire application. It holds the `theme` variable ('light' or 'dark').
- **The Consumer**: Any component (like the Terminal or Taskbar) can simply call `useTheme()` to get the current colors. This makes the code much cleaner and more professional.

---
*Developed as part of the Web Development II Capstone Project.*
