# Dakshin R. — 3D Personal Portfolio

A cinematic 3D personal portfolio website architecture built for **Dakshin R.**, Full Stack Developer.

> **Status:** Initial project scaffolding and routing setup complete. UI, 3D assets, and animations are not yet implemented.

## Tech Stack

- **Framework:** React.js + Vite (JavaScript)
- **3D Rendering:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Animation:** GSAP (`gsap`)
- **Routing:** React Router (`react-router-dom`)
- **Styling:** HTML5, CSS3

## Folder Structure

```text
Dakshin-PortFolio/
├── public/
│   ├── models/          # GLB/GLTF 3D models
│   ├── textures/        # PBR textures, HDRI maps
│   ├── animations/      # External animation clips
│   ├── images/          # Static public images
│   ├── fonts/           # Self-hosted web fonts
│   └── sounds/          # Audio assets
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── styles/
│   │       └── global.css
│   ├── components/
│   │   ├── common/
│   │   ├── navigation/
│   │   └── effects/
│   ├── scenes/
│   │   ├── LandingScene/
│   │   │   ├── LandingScene.jsx
│   │   │   ├── Character.jsx
│   │   │   ├── Environment.jsx
│   │   │   ├── FaceReveal.jsx
│   │   │   └── WebShot.jsx
│   │   └── DashboardScene/
│   │       └── DashboardScene.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── SkillsPage.jsx
│   │   ├── ExperiencePage.jsx
│   │   └── ContactPage.jsx
│   ├── hooks/
│   ├── animations/
│   ├── context/
│   ├── data/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Routes

| Path | Component |
| --- | --- |
| `/` | `LandingPage` |
| `/dashboard` | `DashboardPage` |
| `/about` | `AboutPage` |
| `/skills` | `SkillsPage` |
| `/experience` | `ExperiencePage` |
| `/contact` | `ContactPage` |

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Run Locally (Development)

```bash
npm run dev
```

The development server will start at `http://localhost:5173`.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```
