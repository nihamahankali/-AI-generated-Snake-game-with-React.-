import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Synthwave Odyssey",
    artist: "AI Generative",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Neon Nights",
    artist: "AI Generative",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Cyberpunk Echoes",
    artist: "AI Generative",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="flex flex-col items-start justify-center p-6 bg-black border-2 border-[#00FFFF] border-r-[#FF00FF] border-b-[#FF00FF] shadow-[8px_8px_0px_rgba(255,0,255,0.6)] relative z-20 w-full animate-pulse-slow">
      <div className="mb-6 w-full border-b-2 border-[#00FFFF] pb-2">
        <h2 
          className="text-xl font-mono text-[#00FFFF] uppercase tracking-widest truncate glitch-text" 
          data-text={"> " + currentTrack.title}
        >
          {"> "} {currentTrack.title}
        </h2>
        <p className="text-[#FF00FF] text-xs font-mono uppercase tracking-widest mt-2 bg-[#FF00FF]/10 inline-block px-1 border border-[#FF00FF]/50">
          [ {currentTrack.artist} ]
        </p>
      </div>

      <div className="flex items-center space-x-6">
        <button
          onClick={handlePrev}
          className="p-2 text-[#00FFFF] hover:text-black hover:bg-[#00FFFF] border-2 border-transparent focus:outline-none"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        
        <button
          onClick={handlePlayPause}
          className="p-3 bg-black text-[#FF00FF] border-2 border-[#FF00FF] hover:bg-[#FF00FF] hover:text-black focus:outline-none shadow-[4px_4px_0px_rgba(0,255,255,0.8)] active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
        </button>
        
        <button
          onClick={handleNext}
          className="p-2 text-[#00FFFF] hover:text-black hover:bg-[#00FFFF] border-2 border-transparent focus:outline-none"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      <button
        onClick={() => setIsMuted(!isMuted)}
        className="mt-6 p-1 text-[#00FFFF] border border-[#00FFFF] hover:bg-[#00FFFF] hover:text-black transition-colors text-xs font-mono flex items-center space-x-2"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        <span>{isMuted ? "MUTED" : "AUDIO.ON"}</span>
      </button>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleEnded}
        preload="auto"
      />
    </div>
  );
}
