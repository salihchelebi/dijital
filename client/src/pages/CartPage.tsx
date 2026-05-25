import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export default function CartPage() {
  const { items, totalPrice, totalCount, removeFromCart, updateQty, clearCart } = useCart();

  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto', width: '100%' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          Sepetim {totalCount > 0 && <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'hsl(var(--muted-foreground))' }}>({totalCount} ürün)</span>}
        </h1>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <ShoppingBag size={56} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
            <p style={{ color: 'hsl(var(--muted-foreground))', marginBottom: '1.5rem' }}>Sepetiniz boş</p>
            <Link href="/categories" className="admin-btn-primary" style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
              Alışverişe Başla <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {items.map(item => (
                <div key={item.productKey} className="admin-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem' }}>
                  {item.productImage && (
                    <img src={item.productImage} alt={item.productName} style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.productName}</div>
                    <div style={{ color: 'hsl(var(--accent))', fontWeight: 700 }}>{item.productPrice.toLocaleString('tr-TR')} ₺</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button className="admin-action-btn" onClick={() => updateQty(item.productKey, item.quantity - 1)}><Minus size={13} /></button>
                    <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
                    <button className="admin-action-btn" onClick={() => updateQty(item.productKey, item.quantity + 1)}><Plus size={13} /></button>
                  </div>
                  <button className="admin-action-btn admin-action-danger" onClick={() => removeFromCart(item.productKey)}><Trash2 size={14} /></button>
                </div>
              ))}
              <button className="admin-btn-outline" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }} onClick={clearCart}>Sepeti Temizle</button>
            </div>
            <div className="admin-card">
              <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Sipariş Özeti</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'hsl(var(--muted-foreground))' }}>
                <span>Ara Toplam</span><span>{totalPrice.toLocaleString('tr-TR')} ₺</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'hsl(var(--muted-foreground))' }}>
                <span>Teslimat</span><span style={{ color: 'hsl(var(--accent))' }}>Anında</span>
              </div>
              <div style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>
                <span>Toplam</span><span>{totalPrice.toLocaleString('tr-TR')} ₺</span>
              </div>
              <button className="admin-btn-primary" style={{ width: '100%', justifyContent: 'center', gap: '0.4rem', display: 'flex', alignItems: 'center' }}>
                Ödemeye Geç <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
