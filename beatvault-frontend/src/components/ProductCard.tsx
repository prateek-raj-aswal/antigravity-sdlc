"use client";

import { usePlayerStore } from "@/store/playerStore";
import Link from "next/link";

interface Product {
  id: string;
  title: string;
  productType: string;
  coverImageUrl: string;
  previewUrl?: string;
  bpm?: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const { play, pause, isPlaying, currentTrackUrl } = usePlayerStore();
  const isThisPlaying = isPlaying && currentTrackUrl === product.previewUrl;

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isThisPlaying) {
      pause();
    } else if (product.previewUrl) {
      play(product.previewUrl, product.title);
    }
  };

  return (
    <Link href={`/product/${product.id}`}>
      <div className="product-card">
        <div className="card-image-wrapper">
          <img src={product.coverImageUrl || "/placeholder.jpg"} alt={product.title} className="card-image" />
          {product.productType === 'BEAT' && product.previewUrl && (
            <div className="play-overlay">
              <button className="play-btn" onClick={handlePlayClick}>
                {isThisPlaying ? '⏸' : '▶'}
              </button>
            </div>
          )}
        </div>
        <div className="card-content">
          <div className="card-type">{product.productType.replace('_', ' ')}</div>
          <div className="card-title">{product.title}</div>
          <div className="card-meta">
            {product.bpm && <span>{product.bpm} BPM</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}
