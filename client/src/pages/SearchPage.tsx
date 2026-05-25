import { useState } from 'react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Search, SlidersHorizontal } from 'lucide-react';
import { assets } from '@/lib/assets';

const SAMPLE_RESULTS = [
  { id: 'r1', name: 'Valorant VP 1000', category: 'Oyun Para Birimleri', price: 89, image: assets.products.valorant, badge: 'Çok Satan' },
  { id: 'r2', name: 'Steam Cüzdan 50₺', category: 'Hediye Kartları', price: 55, image: assets.products.steam },
  { id: 'r3', name: 'Netflix Premium 1 Ay', category: 'Abonelikler', price: 189, image: assets.products.entertainment, badge: 'İndirim' },
  { id: 'r4', name: 'PUBG UC 600', category: 'Oyun Para Birimleri', price: 45, image: assets.products.gameCurrency },
  { id: 'r5', name: 'Xbox Gift Card 50$', category: 'Hediye Kartları', price: 1650, image: assets.products.xbox },
];

export default function SearchPage() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split('?')[1] ?? '');
  const initial = params.get('q') ?? '';
  const [query, setQuery] = useState(initial);
  const [submitted, setSubmitted] = useState(!!initial);

  const results = submitted && query
    ? SAMPLE_RESULTS.filter(r => r.name.toLowerCase().includes(query.toLowerCase()) || r.category.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 1000, margin: '0 auto', width: '100%' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.25rem' }}>Ürün Ara</h1>
        <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} style={{ display: 'flex', gap: '0.6rem', marginBottom: '2rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
            <input
              className="cat-form-input"
              style={{ width: '100%', paddingLeft: '2.5rem', fontSize: '1rem' }}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Ürün, kategori veya marka ara…"
              autoFocus
            />
          </div>
          <button type="submit" className="admin-btn-primary" style={{ padding: '0 1.5rem' }}>Ara</button>
        </form>

        {submitted && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.9rem' }}>
                "{query}" için <strong>{results.length}</strong> sonuç
              </span>
              <button className="admin-btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', padding: '0.4rem 0.8rem' }}>
                <SlidersHorizontal size={13} /> Filtrele
              </button>
            </div>
            {results.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'hsl(var(--muted-foreground))' }}>
                <Search size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
                <p>Sonuç bulunamadı. Farklı bir arama terimi deneyin.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                {results.map(r => (
                  <div key={r.id} className="cat-product-card">
                    <div className="cat-product-img-wrap">
                      {r.badge && <span className="cat-badge">{r.badge}</span>}
                      <img src={r.image} alt={r.name} className="cat-product-img" />
                    </div>
                    <div className="cat-product-info">
                      <h3 className="cat-product-name" style={{ fontSize: '0.85rem' }}>{r.name}</h3>
                      <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>{r.category}</p>
                      <div className="cat-price-main" style={{ marginTop: '0.5rem' }}>{r.price.toLocaleString('tr-TR')} ₺</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
