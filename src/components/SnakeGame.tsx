import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);
  
  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Make sure food is not on the snake
      const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood());
    setHasStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === " " && hasStarted) {
        setIsPaused(p => !p);
        return;
      }

      if (!hasStarted && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        setHasStarted(true);
      }

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const timeout = setTimeout(moveSnake, speed);

    return () => clearTimeout(timeout);
  }, [food, gameOver, hasStarted, isPaused, score, generateFood, snake]);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-black border-4 border-[#00FFFF] shadow-[10px_10px_0px_rgba(255,0,255,0.7)] relative overflow-hidden z-20">
      
      {/* Score Header */}
      <div className="flex justify-between w-full mb-6">
        <div className="text-2xl font-mono tracking-widest text-[#00FFFF] border-b-2 border-[#FF00FF] pb-1 w-full text-left uppercase">
          <span className="text-[#FF00FF]">SCORE</span> // {score.toString().padStart(4, '0')}
        </div>
      </div>

      {/* Game Grid */}
      <div 
        className="relative bg-black border-2 border-[#FF00FF] overflow-hidden group"
        style={{
          width: '300px',
          height: '300px',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Draw Food */}
        <div 
          className="bg-[#FF00FF] rounded-none animate-pulse relative"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
            margin: '2px'
          }}
        >
          <div className="absolute inset-0 border border-[#00FFFF] shadow-[0_0_10px_rgba(255,0,255,1)] pointer-events-none mix-blend-screen" />
        </div>

        {/* Draw Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`${isHead ? 'bg-[#00FFFF]' : 'bg-[#00FFFF]/60'} ${isHead ? 'z-10' : ''}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
                margin: '1px'
              }}
            />
          );
        })}
        
        {/* Overlay for Game Over / Start */}
        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 border-4 border-transparent backdrop-blur-[1px]">
            {gameOver ? (
              <div className="text-center">
                <h3 
                  className="text-4xl font-sans font-bold text-[#FF00FF] mb-2 uppercase glitch-text" 
                  data-text="SYS_FAIL!!"
                >
                  SYS_FAIL!!
                </h3>
                <p className="text-[#00FFFF] mb-6 font-mono border-b border-[#00FFFF] inline-block">DATA: {score}</p>
                <button
                  onClick={resetGame}
                  className="px-6 py-2 block mx-auto bg-black border-2 border-[#FF00FF] text-[#00FFFF] font-mono tracking-widest hover:bg-[#FF00FF] hover:text-black transition-colors focus:outline-none uppercase"
                >
                  REBOOT.exe
                </button>
              </div>
            ) : !hasStarted ? (
              <div className="text-center p-4">
                <h3 
                  className="text-2xl font-mono text-[#00FFFF] mb-4 uppercase glitch-text"
                  data-text="INIT_SNAKE"
                >
                  INIT_SNAKE
                </h3>
                <p className="text-[#FF00FF] font-mono text-xs uppercase bg-[#FF00FF]/10 p-2 border border-[#FF00FF]">
                  &gt; INPUT_ARROWS
                </p>
              </div>
            ) : isPaused ? (
              <h3 
                className="text-3xl font-mono text-yellow-400 uppercase glitch-text"
                data-text="HALTED"
              >
                HALTED
              </h3>
            ) : null}
          </div>
        )}
      </div>
      
      <div className="mt-6 text-[#FF00FF] text-[10px] font-mono tracking-widest uppercase flex items-center space-x-2">
        <span className="inline-block w-2 h-2 bg-[#FF00FF] animate-ping" />
        <span>ARROWS.DIR // SPACE.HALT</span>
      </div>
    </div>
  );
}
