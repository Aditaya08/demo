# 🖥️ Alma AI Assistant — macOS & Google Meet Simulator

[![React Version](https://img.shields.io/badge/React-19.0-blue.svg?logo=react)](https://react.dev/)
[![TypeScript Version](https://img.shields.io/badge/TypeScript-6.0-blue.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Vite Version](https://img.shields.io/badge/Vite-8.0-purple.svg?logo=vite)](https://vite.dev/)
[![Styling](https://img.shields.io/badge/Styling-Vanilla%20CSS%20%26%20Glassmorphism-pink.svg)](#-styling--aesthetics)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#)

This project is a high-fidelity, pixel-perfect, and fully interactive **Vite + React + TypeScript** simulation replicating the chat layouts and extension components designed in Figma for the **Alma AI Meeting & Chat Assistant**. 

The simulation brings to life the premium macOS desktop interface, floating hints, and Google Meet integration states with detailed motion keyframes, authentic glassmorphic window designs, and robust interactive flows.

---

## 🗺️ Table of Contents

- [✨ Features Implemented](#-features-implemented)
  - [🖥️ 1. macOS Active Desktop Simulation](#-1-macos-active-desktop-simulation)
  - [💬 2. Draggable Glassmorphic Chat Window ("Ask Alma")](#-2-draggable-glassmorphic-chat-window-ask-alma)
  - [🎙️ 3. Google Meet Call & Extension Mockup](#-3-google-meet-call--extension-mockup)
- [🎨 Styling & Aesthetics](#-styling--aesthetics)
- [📁 Project Directory Structure](#-project-directory-structure)
- [🛠️ Tech Stack & Requirements](#️-tech-stack--requirements)
- [🚀 How to Run Locally](#-how-to-run-locally)
- [🔍 Key Implementation Details](#-key-implementation-details)

---

## ✨ Features Implemented

### 🖥️ 1. macOS Active Desktop Simulation
- **Dynamic Sonoma Wallpaper**: Rendered with fluid radial linear waves that shift and animate smoothly via active CSS.
- **Finder Menu Bar**: Complete with standard macOS menus on the left, and a live updating system clock/date on the right.
- **Interactive Magnifying Dock**: Zoom scaling magnifying animations on hover (using custom cubic-bezier curves), tooltips, and active indicator dot markers.

### 💬 2. Draggable Glassmorphic Chat Window ("Ask Alma")
- **Custom Drag Operations**: Drag the chat client anywhere around the simulated desktop workspace via the window header.
- **Authentic Traffic Lights**: Active traffic controls to close, minimize (to the floating widget hint in the top right), or maximize/center.
- **Dynamic Chat Engine**: 
  - Type any custom instruction in the input bar and press Enter to see realistic AI thinking/typing indicators (1.5s delay) and context-aware replies from Alma.
  - Includes signature Figma **S-shaped voice message layout curved arrows** pointing from the left card structures.

### 🎙️ 3. Google Meet Call & "Start Alma Notes" Extension Mockups
- **Meet Browser Shell**: Simulated Chrome layout containing exact Figma meet URLs, lock badges, secure headers, and meeting indicators.
- **Call Participants**: Grid layout for John Doe and bottom-right picture-in-picture slot for Sarah with responsive avatar rings and status icons.
- **Active Note-Taking Widget**:
  - Displays simulated meeting transcription lines from participants dynamically.
  - Features an animated orange **soundwave audio bar oscillator** indicating real-time listening.
  - Minimizes into a vertical pill capsule with pulsing lights, or expands back on click.
  - **Publish to Chat**: Injects compiled summary bullet recaps of the call directly back into the Ask Alma desktop chat history seamlessly!

---

## 🎨 Styling & Aesthetics

This project leverages cutting-edge web design patterns to replicate a premium desktop environment:
- **Glassmorphism**: Built using high-precision `backdrop-filter: blur(...)` combined with translucent border accents, thin drop-shadow vectors, and layered linear-gradients.
- **Micro-animations**: Staggered entering transitions, bouncing notifications, pulsing dock markers, and hover elasticities that feel responsive and organic.
- **Strict Color Tokens**: Curated HSL color palette mapping exactly to macOS Sonoma visual signatures and Google Meet's signature UI styles.

---

## 📁 Project Directory Structure

```text
demo/
├── public/                 # Static assets & public files
├── src/
│   ├── assets/             # Project-specific icons & visual resources
│   ├── App.tsx             # Core Monolith React component implementing full simulation UI & states
│   ├── App.css             # Component-level layout overrides
│   ├── index.css           # Core styling system, theme variables, glassmorphic styles & keyframes
│   └── main.tsx            # Application entrypoint
├── eslint.config.js        # Linting rules configuration
├── package.json            # Node project configuration and dependencies
├── tsconfig.json           # TypeScript configuration compiler parameters
├── vite.config.ts          # Vite build tool settings
└── README.md               # Project documentation (this file)
```

---

## 🛠️ Tech Stack & Requirements

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
  - Utilizes functional state hooks, effect listeners for dragging and clocks, and dynamic UI conditions.
- **Build Tool**: [Vite 8](https://vite.dev/)
  - Offers ultra-fast hot module replacement (HMR) and optimized build configs.
- **Icons**: [Lucide React](https://lucide.dev/)
  - Clean, custom vector path SVGs matching standard macOS and control toolbar paradigms.
- **Styling**: Pure Vanilla CSS
  - Custom system properties, fluid layout calculations (`calc`), responsive grid layers, and device aspect ratios.

---

## 🚀 How to Run Locally

### 1. Install Dependencies
Navigate to the root directory and install all node packages:
```bash
npm install
```

### 2. Start the Development Server
Launch the local Vite server:
```bash
npm run dev
```
Open your browser and navigate to **`http://localhost:5173/`** to explore the interactive simulator!

### 3. Build for Production
To compile and bundle assets for high-performance production distribution:
```bash
npm run build
```
The optimized bundle will be compiled inside the `dist/` directory.

---

## 🔍 Key Implementation Details

> [!NOTE]
> The Ask Alma chat assistant panel is completely interactive. If you send custom messages, you'll receive dynamic, simulated responses with active UI feedback.

> [!TIP]
> Use the Google Meet extension panel to write call notes and click the "Publish" button to see them instantly synced into the desktop "Ask Alma" chat history container!
# demo
