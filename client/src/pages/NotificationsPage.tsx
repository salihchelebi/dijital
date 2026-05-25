import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Bell, Package, Tag, Info } from 'lucide-react';

const MOCK_NOTIFS = [
  { id: 1, title: 'Siparişiniz Teslim Edildi', message: 'Valorant VP 1000 kodunuz e-postanıza gönderildi.', type: 'order', time: '2 saat önce', isRead: false },
  { id: 2, title: 'Fiyat Düştü!', message: 'Takip ettiğiniz Steam Cüzdan 50₺ ürünü %15 indirimde.', type: 'deal', time: 'Dün', isRead: true },
  { id: 3, title: 'Hoş Geldiniz', message: 'Dijital Pazaryeri\'ne katıldığınız için teşekkürler!', type: 'info', time: '3 gün önce', isRead: true },
];

const ICON_MAP: Record<string, typeof Bell> = { order: Package, deal: Tag, info: Info };

export default function NotificationsPage() {
  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 700, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Bildirimler</h1>
          <button className="admin-btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>Tümünü Okundu İşaretle</button>
        </div>
        <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
          {MOCK_NOTIFS.map((n, i) => {
            const Icon = ICON_MAP[n.type] ?? Bell;
            return (
              <div key={n.id} style={{
                display: 'flex', gap: '0.9rem', padding: '1rem 1.25rem',
                borderBottom: i < MOCK_NOTIFS.length - 1 ? '1px solid hsl(var(--border))' : 'none',
                background: n.isRead ? 'transparent' : 'hsl(var(--accent)/0.05)',
              }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'hsl(var(--muted))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <Icon size={17} style={{ color: 'hsl(var(--accent))' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: n.isRead ? 500 : 700, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{n.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'hsl(var(--muted-foreground))' }}>{n.message}</div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', flexShrink: 0 }}>{n.time}</div>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
