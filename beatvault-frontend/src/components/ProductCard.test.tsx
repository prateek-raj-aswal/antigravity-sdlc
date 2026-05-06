import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProductCard from './ProductCard';
import { usePlayerStore } from '@/store/playerStore';
import React from 'react';

// Mock the Link component from Next.js
vi.mock('next/link', () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>
}));

describe('ProductCard', () => {
  beforeEach(() => {
    usePlayerStore.setState({ currentTrackUrl: null, currentTrackTitle: null, isPlaying: false });
  });

  const mockProduct = {
    id: "1",
    title: "Test Beat",
    productType: "BEAT",
    coverImageUrl: "/test.jpg",
    previewUrl: "http://test.com/preview.mp3",
    bpm: 120
  };

  it('should render product details', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Beat')).toBeDefined();
    expect(screen.getByText('BEAT')).toBeDefined();
    expect(screen.getByText('120 BPM')).toBeDefined();
  });

  it('should toggle play on click', () => {
    const { container } = render(<ProductCard product={mockProduct} />);
    const playBtn = container.querySelector('.play-btn');
    expect(playBtn).not.toBeNull();
    
    // Initial state
    expect(playBtn?.textContent).toBe('▶');
    
    // Play
    fireEvent.click(playBtn!);
    expect(usePlayerStore.getState().isPlaying).toBe(true);
  });
});
