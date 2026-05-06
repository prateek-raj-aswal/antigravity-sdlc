import { describe, it, expect, beforeEach } from 'vitest';
import { usePlayerStore } from './playerStore';

describe('playerStore', () => {
  beforeEach(() => {
    // Reset store
    usePlayerStore.setState({ currentTrackUrl: null, currentTrackTitle: null, isPlaying: false });
  });

  it('should start with empty state', () => {
    const state = usePlayerStore.getState();
    expect(state.isPlaying).toBe(false);
    expect(state.currentTrackUrl).toBeNull();
  });

  it('should play a track', () => {
    usePlayerStore.getState().play('http://test.com/track.mp3', 'Test Track');
    const state = usePlayerStore.getState();
    expect(state.isPlaying).toBe(true);
    expect(state.currentTrackUrl).toBe('http://test.com/track.mp3');
    expect(state.currentTrackTitle).toBe('Test Track');
  });

  it('should pause playback', () => {
    usePlayerStore.getState().play('http://test.com/track.mp3', 'Test Track');
    usePlayerStore.getState().pause();
    const state = usePlayerStore.getState();
    expect(state.isPlaying).toBe(false);
  });
});
