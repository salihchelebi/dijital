import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';

const MOCK_ORDERS = [
  { id: '#DP-10042', product: 'Valorant VP 1000', price: 89, status: 'completed', date: '24 May 2026', delivery: 'Anında Teslim' },
  { id: '#DP-10038', product: 'Steam Cüzdan 50₺', price: 55, status: 'completed', date: '21 May 2026', delivery: 'Anında Teslim' },
  { id: '#DP-10031', product: 'Netflix Premium 1 Ay', price: 189, status: 'pending', date: '18 May 2026', delivery: 'Bekleniyor' },
];

const STATUS_MAP: Record<string, { label: string; color: string; icon: typeof CheckCircle }> = {
  completed: { label: 'Tamamlandı', color: '#22c55e', icon: CheckCircle },
  pending:   { label: 'İşlemde',    color: '#f59e0b', icon: Clock },
  cancelled: { label: 'İptal',      color: '#ef4444', icon: XCircle },
};

export default function OrdersPage() {
  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 900, margin: '0 auto', width: '100%' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Siparişlerim</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {MOCK_ORDERS.map(order => {
            const s = STATUS_MAP[order.status];
            const Icon = s.icon;
            return (
              <div key={order.id} className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem' }}>
                <Package size={32} style={{ flexShrink: 0, opacity: 0.5 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{order.product}</div>
                  <div style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>{order.id} · {order.date}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: 'hsl(var(--accent))' }}>{order.price.toLocaleString('tr-TR')} ₺</div>
                  <div style={{ fontSize: '0.78rem', color: s.color, display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                    <Icon size={12} />{s.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
