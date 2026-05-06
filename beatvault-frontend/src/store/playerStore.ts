import { create } from 'zustand';

interface PlayerState {
  currentTrackUrl: string | null;
  currentTrackTitle: string | null;
  isPlaying: boolean;
  play: (url: string, title: string) => void;
  pause: () => void;
  toggle: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentTrackUrl: null,
  currentTrackTitle: null,
  isPlaying: false,
  play: (url, title) => set({ currentTrackUrl: url, currentTrackTitle: title, isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  toggle: () => set((state) => ({ isPlaying: !state.isPlaying }))
}));
