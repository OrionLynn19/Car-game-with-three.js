# 🚗 Car Game with Three.js

A browser-based 3D car-crossing game inspired by Frogger, built with [Three.js](https://threejs.org/) and [Vite](https://vitejs.dev/). Navigate your car across endless lanes of oncoming traffic — cars and trucks — and see how far you can go before getting hit!

## 🎮 Gameplay

- Guide your car **forward** across roads filled with moving vehicles.
- Dodge **cars** and **trucks** travelling in both directions.
- Your **score** is the number of rows you successfully cross.
- The game ends the moment your car collides with a vehicle.
- Hit **Restart** to play again.

## ✨ Features

- Procedurally generated, infinite road layout with grass, forest, and vehicle lanes.
- Smooth 3D rendering using Three.js (`MeshLambertMaterial`, `Box3` collision detection).
- Vehicles (cars and trucks) wrap around the edges of each lane.
- Score displayed in real-time; final score shown on the Game Over screen.
- Supports both **keyboard** and **on-screen button** controls.

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [Three.js](https://threejs.org/) v0.180 | 3D rendering engine |
| [Vite](https://vitejs.dev/) v7 | Dev server & bundler |
| Vanilla JavaScript (ES Modules) | Game logic |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/OrionLynn19/Car-game-with-three.js.git
cd Car-game-with-three.js

# Install dependencies
npm install
```

### Running the Dev Server

```bash
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`) in your browser.

### Building for Production

```bash
npm run build       # Outputs to the dist/ folder
npm run preview     # Preview the production build locally
```

## 🎹 Controls

| Action | Keyboard | On-Screen Button |
|--------|----------|-----------------|
| Move Forward | `W` | **w** |
| Move Backward | `S` | **s** |
| Move Left | `A` | **a** |
| Move Right | `D` | **d** |

## 📁 Project Structure

```
Car-game-with-three.js/
├── index.html                  # App entry point & UI (score, controls, game-over overlay)
├── package.json
├── public/
│   └── vite.svg
└── src/
    ├── main.js                 # Scene setup, game loop, restart logic
    ├── animatePlayer.js        # Animates the player car's movement
    ├── animateVehicles.js      # Moves traffic vehicles across lanes
    ├── collectUserInput.js     # Keyboard & button input handling
    ├── hit.js                  # Collision detection & game-over state
    ├── constant.js             # Tile size & grid boundary constants
    ├── style.css               # UI styling
    ├── components/
    │   ├── Camera.js           # Perspective camera setup
    │   ├── Car.js              # Car 3D model
    │   ├── DirectionalLight.js # Scene lighting
    │   ├── Grass.js            # Grass / safe-zone row
    │   ├── Map.js              # Map generation & row management
    │   ├── Player.js           # Player model, position state & move queue
    │   ├── Renderer.js         # WebGL renderer setup
    │   ├── Road.js             # Road row 3D object
    │   ├── Tree.js             # Tree 3D model
    │   ├── Truck.js            # Truck 3D model
    │   └── wheel.js            # Reusable wheel geometry helper
    └── utilities/
        ├── calculateFinalPosition.js   # Computes target position after a move
        ├── endsUpInValidPosition.js    # Validates moves against grid boundaries & trees
        └── generateRows.js             # Procedurally generates row data (type, vehicles, trees)
```

## 📜 License

This project is open source. Feel free to fork and build on it!
