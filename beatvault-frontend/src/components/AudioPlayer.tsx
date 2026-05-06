"use client";

import { useEffect, useRef } from "react";
import { usePlayerStore } from "@/store/playerStore";

export default function AudioPlayer() {
  const { currentTrackUrl, currentTrackTitle, isPlaying, toggle } = usePlayerStore();
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackUrl]);

  return (
    <div className={`global-player ${currentTrackUrl ? 'active' : ''}`}>
      {currentTrackUrl && (
        <audio 
          ref={audioRef} 
          src={currentTrackUrl} 
          onEnded={() => usePlayerStore.getState().pause()} 
          autoPlay={isPlaying}
        />
      )}
      <div className="player-controls">
        <button className="player-play-pause" onClick={toggle}>
          {isPlaying ? '⏸' : '▶'}
        </button>
      </div>
      <div className="player-track-info">
        <div style={{ fontWeight: 600 }}>{currentTrackTitle || "Unknown Track"}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>BeatVault Preview</div>
      </div>
    </div>
  );
}
