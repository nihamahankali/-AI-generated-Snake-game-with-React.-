/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 md:p-8 font-sans selection:bg-[#FF00FF] overflow-x-hidden relative">
      {/* Glitch Overlay Elements */}
      <div className="static-noise-overlay" />
      <div className="crt-scanline" />

      <div className="z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center screen-tear relative">
        
        {/* Main Game Area */}
        <div className="col-span-1 lg:col-span-8 flex justify-center lg:justify-start">
          <SnakeGame />
        </div>
        
        {/* Sidebar / Controls */}
        <div className="col-span-1 lg:col-span-4 flex flex-col space-y-12">
          <div className="text-center lg:text-left block">
            <h1 
              data-text="NEON_SNAKE"
              className="glitch-text text-6xl md:text-7xl font-mono text-white tracking-tighter uppercase"
            >
              NEON_SNAKE
            </h1>
            <p className="text-[#00FFFF] mt-4 font-mono text-xs tracking-widest uppercase border-l-4 border-[#FF00FF] pl-2">
              &gt; STATUS: INITIALIZED
              <br/>
              &gt; SEQUENCE: READY
            </p>
          </div>
          
          <MusicPlayer />
        </div>
        
      </div>
    </div>
  );
}
