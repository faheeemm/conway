import { useState, useEffect, useRef } from "react";
import './App.css';

const ROWS = 20;
const COLS = 30;

function createEmptyGrid() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

function countNeighbors(grid, row, col) {
  let count = 0;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i === 0 && j === 0) continue;
      const r = row + i;
      const c = col + j;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
        count += grid[r][c];
      }
    }
  }
  return count;
}

function getNextGeneration(grid) {
  return grid.map((row, rowIdx) =>
    row.map((cell, colIdx) => {
      const neighbors = countNeighbors(grid, rowIdx, colIdx);
      if (cell === 1) {
        return neighbors === 2 || neighbors === 3 ? 1 : 0;
      } else {
        return neighbors === 3 ? 1 : 0;
      }
    })
  );
}

function App() {
  const [grid, setGrid] = useState(createEmptyGrid());
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setGrid((g) => getNextGeneration(g));
      }, 200);
    } else {
      clearInterval(intervalRef.current);
    }
  
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const toggleCell = (row, col) => {
    const newGrid = grid.map((r) => [...r]);
    newGrid[row][col] = grid[row][col] ? 0 : 1;
    setGrid(newGrid);
  };

  const nextGen = () => {
    setGrid((g) => getNextGeneration(g));
  };

  const clearGrid = () => {
    setIsRunning(false);
    setGrid(createEmptyGrid());
  };
  
  const randomizeGrid = () => {
    setIsRunning(false);
    const newGrid = Array.from({ length: ROWS }, () =>
      Array.from({ length: COLS }, () => (Math.random() > 0.7 ? 1 : 0))
    );
    setGrid(newGrid);
  };

  // CLASSY TAB BLUR TRICK
  useEffect(() => {
    const originalTitle = document.title;
  
    const handleVisibilityChange = () => {
      document.title = document.hidden ? 'please come back :(' : originalTitle;
    };
  
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  return (
    <div className="app">
      <h1>Game of Life</h1>
      
      <div className="controls">
        <button onClick={() => setIsRunning((r) => !r)}>
          {isRunning ? 'Pause' : 'Play'}
        </button>
        <button onClick={nextGen}>Next Generation</button>
        <button onClick={randomizeGrid}>Random</button>
        <button onClick={clearGrid}>Clear</button>
      </div>
      
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${COLS}, 20px)` }}
      >
        {grid.map((row, rowIdx) =>
          row.map((cell, colIdx) => (
            <div
              key={`${rowIdx}-${colIdx}`}
              onClick={() => toggleCell(rowIdx, colIdx)}
              className={cell ? 'cell alive' : 'cell'}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default App;