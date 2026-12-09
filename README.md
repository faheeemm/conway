# Game of Life (React)

An interactive implementation of Conway's Game of Life built with React + Vite.

🔗 **[Live Demo](#)** <!-- add your deployed link here -->

## What is this?

Conway's Game of Life is a cellular automaton — a grid of cells that are either alive or dead, evolving each "tick" based on simple rules:

- A live cell with 2–3 live neighbors survives
- A live cell with <2 or >3 live neighbors dies
- A dead cell with exactly 3 live neighbors becomes alive

No code behind it beyond those rules — yet it produces gliders, oscillators, and some genuinely chaotic patterns.

## Features

- Click to toggle cells on/off
- Play/Pause auto-simulation
- Step forward one generation manually
- Randomize the grid
- Clear the grid

## Tech Stack

- React
- Vite

## Getting Started

```bash
git clone https://github.com/<your-username>/game-of-life-react.git
cd game-of-life-react
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment

Deployed on [Vercel](https://vercel.com). Any push to `main` auto-redeploys.

## How it works

The grid is a 2D array (`ROWS x COLS`) of `0`s and `1`s stored in state. Each tick, every cell's live neighbor count is computed and the rules above are applied to produce the next generation — immutably, so React detects the change and re-renders.

## License

MIT