import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Wallet, ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react';

const MOCK_TX = [
  { id: 1, desc: 'Valorant VP 1000 - Satın Alım', amount: -89, type: 'purchase', date: '24 May 2026' },
  { id: 2, desc: 'Cüzdan Yüklemesi', amount: 500, type: 'deposit', date: '20 May 2026' },
  { id: 3, desc: 'Steam Cüzdan 50₺ - Satın Alım', amount: -55, type: 'purchase', date: '18 May 2026' },
];

export default function WalletPage() {
  const balance = 356;
  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 860, margin: '0 auto', width: '100%' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Cüzdanım</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <div className="admin-card" style={{ background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--accent)/0.7))', color: '#fff' }}>
            <div style={{ fontSize: '0.85rem', opacity: 0.85, marginBottom: '0.4rem' }}>Mevcut Bakiye</div>
            <div style={{ fontSize: '2rem', fontWeight: 800 }}>{balance.toLocaleString('tr-TR')} ₺</div>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.6rem' }}>
              <button style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 8, padding: '0.4rem 0.8rem', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.82rem' }}>
                <Plus size={13} /> Yükle
              </button>
            </div>
          </div>
          <div className="admin-card">
            <div style={{ fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', marginBottom: '0.4rem' }}>Çekilebilir Bakiye</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>0 ₺</div>
            <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))', marginTop: '0.5rem' }}>Satıcı hesabı için</div>
          </div>
        </div>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>İşlem Geçmişi</h2>
        <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
          {MOCK_TX.map(tx => (
            <div key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.9rem 1.25rem', borderBottom: '1px solid hsl(var(--border))' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: tx.type === 'deposit' ? 'hsl(142 76% 36% / 0.15)' : 'hsl(var(--muted))' }}>
                {tx.type === 'deposit' ? <ArrowDownLeft size={16} style={{ color: '#22c55e' }} /> : <ArrowUpRight size={16} style={{ color: 'hsl(var(--muted-foreground))' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{tx.desc}</div>
                <div style={{ fontSize: '0.78rem', color: 'hsl(var(--muted-foreground))' }}>{tx.date}</div>
              </div>
              <div style={{ fontWeight: 700, color: tx.amount > 0 ? '#22c55e' : 'inherit' }}>
                {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('tr-TR')} ₺
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
