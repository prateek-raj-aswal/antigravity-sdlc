"use client";

import { usePlayerStore } from "@/store/playerStore";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Mock Data
const mockProduct = {
  id: "1",
  title: "Midnight Trap",
  productType: "BEAT",
  description: "A dark, atmospheric trap beat with heavy 808s and crisp hi-hats. Perfect for late night sessions.",
  coverImageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80",
  previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  bpm: 140,
  musicKey: "C Minor",
  licenses: [
    { id: "l1", tierName: "Basic Lease", price: 29.99, distributionLimit: 100000 },
    { id: "l2", tierName: "Premium Lease", price: 49.99, distributionLimit: 500000 },
    { id: "l3", tierName: "Exclusive", price: 500.00, distributionLimit: -1 }
  ]
};

export default function ProductDetail({ params }: { params: { id: string } }) {
  const [selectedLicense, setSelectedLicense] = useState(mockProduct.licenses[0].id);
  const { play, pause, isPlaying, currentTrackUrl } = usePlayerStore();
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();
  
  const isThisPlaying = isPlaying && currentTrackUrl === mockProduct.previewUrl;

  const handleAddToCart = () => {
    const license = mockProduct.licenses.find(l => l.id === selectedLicense);
    if (license) {
      addItem({
        id: Date.now().toString(),
        productId: mockProduct.id,
        productTitle: mockProduct.title,
        licenseId: license.id,
        licenseName: license.tierName,
        price: license.price
      });
      router.push('/cart');
    }
  };

  return (
    <div className="product-detail">
      <div>
        <div style={{position: 'relative', borderRadius: '20px', overflow: 'hidden'}}>
          <img src={mockProduct.coverImageUrl} alt={mockProduct.title} className="detail-image" />
          <div className="play-overlay" style={{opacity: 1, background: 'rgba(0,0,0,0.2)'}}>
             <button className="play-btn" style={{width: '80px', height: '80px', fontSize: '2rem'}} onClick={() => isThisPlaying ? pause() : play(mockProduct.previewUrl, mockProduct.title)}>
               {isThisPlaying ? '⏸' : '▶'}
             </button>
          </div>
        </div>
      </div>
      
      <div>
        <div className="card-type" style={{fontSize: '1rem'}}>{mockProduct.productType}</div>
        <h1 className="detail-title">{mockProduct.title}</h1>
        <div style={{display: 'flex', gap: '2rem', marginBottom: '2rem', color: 'var(--text-secondary)'}}>
          <span>{mockProduct.bpm} BPM</span>
          <span>Key: {mockProduct.musicKey}</span>
        </div>
        
        <p style={{lineHeight: 1.6, marginBottom: '2rem', fontSize: '1.1rem'}}>{mockProduct.description}</p>
        
        <h3>Select License</h3>
        <div className="license-options">
          {mockProduct.licenses.map(license => (
            <div 
              key={license.id} 
              className={`license-card ${selectedLicense === license.id ? 'selected' : ''}`}
              onClick={() => setSelectedLicense(license.id)}
            >
              <div>
                <div className="license-name">{license.tierName}</div>
                <div style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem'}}>
                  {license.distributionLimit === -1 ? 'Unlimited Streams' : `Up to ${license.distributionLimit.toLocaleString()} Streams`}
                </div>
              </div>
              <div className="license-price">${license.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
        
        <button className="buy-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
