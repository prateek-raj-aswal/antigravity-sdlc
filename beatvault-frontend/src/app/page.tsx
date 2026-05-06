import ProductCard from "@/components/ProductCard";

// Mock Data representing what the API would return
const mockProducts = [
  {
    id: "1",
    title: "Midnight Trap",
    productType: "BEAT",
    coverImageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&q=80",
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    bpm: 140
  },
  {
    id: "2",
    title: "Vintage Boom Bap",
    productType: "BEAT",
    coverImageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80",
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    bpm: 88
  },
  {
    id: "3",
    title: "Essential Drum Kit Vol 1",
    productType: "DRUM_KIT",
    coverImageUrl: "https://images.unsplash.com/photo-1519683109079-d5f539e1542f?w=500&q=80"
  },
  {
    id: "4",
    title: "Lofi Guitars Pack",
    productType: "SAMPLE_PACK",
    coverImageUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&q=80"
  }
];

export default function Home() {
  return (
    <main>
      <h1 style={{fontSize: '3rem', fontWeight: 800, marginBottom: '1rem'}}>Discover Premium Sounds</h1>
      <p style={{color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.2rem'}}>
        High quality beats, drum kits, and sample packs for modern producers.
      </p>
      
      <div className="product-grid">
        {mockProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
