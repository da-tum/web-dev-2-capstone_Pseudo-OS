# Apps Explained: Building Logic

This document explains the internal logic of the built-in Pseudo-OS applications.

---

## 1. `src/pages/Terminal.jsx` (Command Line)
Simulates a Unix-like terminal environment.

### Line-by-Line Breakdown:
1. `const [history, setHistory] = useState([]);`
   - **What**: An array of previous command outputs.
   - **Why**: Allows the terminal to show a scrollable list of what you've done.

2. `const commands = { ... }`
   - **What**: A dictionary of available commands (`help`, `ls`, `clear`, etc.).
   - **Why**: Acts as the "Kernel" for the terminal. When you type a word, the code checks if it exists in this dictionary.

3. `handleCommand(e) { if (e.key === 'Enter') { ... } }`
   - **What**: Keyboard event listener.
   - **Implementation**: It captures the input text, clears the input box, and runs the command logic.
   - **Removal Impact**: You would have to click a "Submit" button for every command, which feels wrong for a terminal.

---

## 2. `src/pages/FileExplorer.jsx` (FileSystem)
A visual representation of a virtual disk.

### Line-by-Line Breakdown:
1. `const [currentPath, setCurrentPath] = useState('/');`
   - **What**: Tracks where you are in the folder tree.
   - **Why**: Allows the explorer to "navigate" into subdirectories.

2. `const fileSystem = { ... }`
   - **What**: A deeply nested JavaScript object.
   - **Why**: Simulates a hard drive. Since there is no real backend, the OS "fakes" the files using this object.
   - **Replacement**: In a real OS, you would fetch this data from an API or a local database.

---

## 3. `src/pages/Calculator.jsx` (The Tool)
A standard math utility.

### Line-by-Line Breakdown:
1. `const [display, setDisplay] = useState('0');`
   - **What**: The calculator screen state.

2. `eval(expression);` (Note: In a real app, use a math library).
   - **What**: Calculates the result.
   - **Why**: Simplest way to handle string-based math logic.

---

## Summary of App Logic
All apps in Pseudo-OS are **purely client-side**. They do not save data to a database. If you add a "Note" in the Notes app and refresh the page, it will disappear (unless `localStorage` is implemented specifically for that app).

### Future Improvement Recommendations:
- **Persistence**: Add `localStorage` to the Notes and FileExplorer apps so user changes persist.
- **Multitasking**: Update the `Layout` to allow multiple windows to be open at once (currently, only one app is visible at a time due to React Router).
