# Pseudo-OS: Project Overview & Architecture

This document provides a high-level explanation of the **Pseudo-OS** project, its purpose, technology stack, and its role in the future of cloud computing.

## 🌟 The Vision: Cloud-Native Computing
The **Pseudo-OS** is more than a web simulation; it is a prototype for **Desktop-as-a-Service (DaaS)**. As the industry moves toward "Thin Client" architectures, where local hardware is just a portal to cloud-hosted power, the browser becomes the primary Operating System. This project explores how to build a high-performance, multitasking environment that is entirely hardware-agnostic and accessible from any device in the world.

## 1. Project Purpose
The **Pseudo-OS** provides a familiar desktop-like environment inside a browser. It features:
- **Window Management**: Draggable, resizable, and responsive app containers.
- **Persistent Shell**: A global Top-bar and Dock for navigation.
- **Utility Apps**: Functional Terminal, File Explorer, and Calculator to demonstrate real-world logic processing.

## 2. Technology Stack
- **React (v18)**: Core UI engine.
- **Vite**: Ultra-fast build tool.
- **React Router (v7)**: Handles OS-wide routing and app management.
- **CSS3 (Vanilla)**: Features Glassmorphism and Fluid Responsiveness.

## 3. High-Level Architecture
- `/src/context`: Manages global visual state (Theme Persistence).
- `/src/components`: The "OS Shell" elements (Window Wrapper, Dock).
- `/src/pages`: The standalone applications.
- `/src/index.css`: The global Design System and Media Queries.

## 4. Key Design Patterns
- **Layout Pattern**: Persistent shell architecture for seamless app swapping.
- **HOC Wrapper**: The `OSWindow` component provides a standardized shell for all apps.
- **Liquid Design**: Responsive media queries that transform the UI for mobile devices.

---
*Proceed to [CORE_LOGIC.md](CORE_LOGIC.md) for a line-by-line breakdown of the boot process.*
