import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Zap, Clock } from 'lucide-react';
import { assets } from '@/lib/assets';

const DEALS = [
  { id: 'd1', name: 'Valorant VP 2100', price: 175, oldPrice: 210, discount: 17, image: assets.products.valorantAlt, ends: '23:14:32', badge: 'Günün Fırsatı' },
  { id: 'd2', name: 'Steam Cüzdan 100₺', price: 108, oldPrice: 135, discount: 20, image: assets.products.steamWallet, ends: '11:42:08', badge: 'Flash Kampanya' },
  { id: 'd3', name: 'Netflix Premium 3 Ay', price: 499, oldPrice: 599, discount: 17, image: assets.products.entertainment, ends: '06:22:55', badge: 'Sınırlı Stok' },
  { id: 'd4', name: 'PUBG UC 1800', price: 99, oldPrice: 130, discount: 24, image: assets.products.gameCurrencyAlt, ends: '18:05:11', badge: 'Son Stok' },
  { id: 'd5', name: 'Xbox Gift Card 50$', price: 1650, oldPrice: 1800, discount: 8, image: assets.products.xbox, ends: '09:58:44', badge: 'Fiyat Düştü' },
];

export default function DealsPage() {
  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
          <Zap size={22} style={{ color: '#f59e0b' }} />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Günün Fırsatları</h1>
        </div>
        <p style={{ color: 'hsl(var(--muted-foreground))', marginBottom: '2rem', fontSize: '0.92rem' }}>Süresi sınırlı kampanyalar ve özel indirimler</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem' }}>
          {DEALS.map(deal => (
            <div key={deal.id} className="cat-product-card" style={{ position: 'relative' }}>
              <div className="cat-product-img-wrap">
                <span className="cat-badge" style={{ background: '#ef4444' }}>-{deal.discount}%</span>
                <img src={deal.image} alt={deal.name} className="cat-product-img" />
              </div>
              <div className="cat-product-info">
                <h3 className="cat-product-name" style={{ fontSize: '0.85rem' }}>{deal.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.4rem' }}>
                  <span className="cat-price-main">{deal.price.toLocaleString('tr-TR')} ₺</span>
                  <span className="cat-price-old">{deal.oldPrice.toLocaleString('tr-TR')} ₺</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.5rem', fontSize: '0.75rem', color: '#f59e0b' }}>
                  <Clock size={11} /> {deal.ends} kaldı
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
