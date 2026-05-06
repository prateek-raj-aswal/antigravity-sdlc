"use client";

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, getTotal, clearCart } = useCartStore();
  const [checkoutLinks, setCheckoutLinks] = useState<string[]>([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    // Simulating backend checkout response
    setTimeout(() => {
      setCheckoutLinks(items.map(item => `https://beatvault-cdn.local/secure-download/${item.productId}`));
      clearCart();
      setIsCheckingOut(false);
    }, 1500);
  };

  if (checkoutLinks.length > 0) {
    return (
      <div className="product-detail" style={{display: 'block', textAlign: 'center'}}>
        <h1 style={{fontSize: '3rem', marginBottom: '2rem'}}>Thank You!</h1>
        <p style={{color: 'var(--text-secondary)', marginBottom: '3rem'}}>Here are your secure download links:</p>
        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center'}}>
          {checkoutLinks.map((link, i) => (
            <a key={i} href={link} style={{padding: '1rem 2rem', background: 'var(--surface-color)', border: '1px solid var(--accent-color)', borderRadius: '8px', color: 'var(--accent-color)', fontWeight: 600}}>
              Download Item {i + 1}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{fontSize: '3rem', fontWeight: 800, marginBottom: '2rem'}}>Your Cart</h1>
      
      {items.length === 0 ? (
        <div style={{color: 'var(--text-secondary)'}}>
          <p style={{marginBottom: '2rem'}}>Your cart is empty.</p>
          <Link href="/" style={{color: 'var(--accent-color)'}}>Browse Products</Link>
        </div>
      ) : (
        <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem'}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            {items.map(item => (
              <div key={item.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'var(--surface-color)', borderRadius: '12px', border: '1px solid var(--border-color)'}}>
                <div>
                  <div style={{fontWeight: 600, fontSize: '1.2rem'}}>{item.productTitle}</div>
                  <div style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>{item.licenseName || 'Standard License'}</div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '2rem'}}>
                  <div style={{fontWeight: 800, fontSize: '1.2rem'}}>${item.price.toFixed(2)}</div>
                  <button onClick={() => removeItem(item.id)} style={{background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem'}}>&times;</button>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{background: 'var(--surface-color)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-color)', height: 'fit-content'}}>
            <h3 style={{marginBottom: '1.5rem', fontSize: '1.5rem'}}>Order Summary</h3>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.2rem'}}>
              <span>Total</span>
              <span style={{fontWeight: 800}}>${getTotal().toFixed(2)}</span>
            </div>
            <button 
              className="buy-btn" 
              onClick={handleCheckout} 
              disabled={isCheckingOut}
              style={{opacity: isCheckingOut ? 0.7 : 1}}
            >
              {isCheckingOut ? 'Processing...' : 'Complete Purchase'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
