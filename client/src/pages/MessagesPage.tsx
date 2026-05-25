import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';

const MOCK_CONVS = [
  { id: 1, seller: 'GameShop TR', lastMsg: 'Ürününüz teslim edildi, keyifli oyunlar!', time: '14:32', unread: 0 },
  { id: 2, seller: 'DigitalStore', lastMsg: 'Kod gönderildi, kontrol eder misiniz?', time: 'Dün', unread: 1 },
];

export default function MessagesPage() {
  const [active, setActive] = useState<number | null>(null);
  const [input, setInput] = useState('');

  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 960, margin: '0 auto', width: '100%' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Mesajlar</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1rem', height: 500 }}>
          <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
            {MOCK_CONVS.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}>
                <MessageSquare size={32} style={{ margin: '0 auto 0.5rem', opacity: 0.3 }} />
                <p style={{ fontSize: '0.85rem' }}>Henüz mesaj yok</p>
              </div>
            ) : (
              MOCK_CONVS.map(conv => (
                <div
                  key={conv.id}
                  onClick={() => setActive(conv.id)}
                  style={{ padding: '0.9rem 1rem', cursor: 'pointer', borderBottom: '1px solid hsl(var(--border))', background: active === conv.id ? 'hsl(var(--accent)/0.08)' : 'transparent' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{conv.seller}</span>
                    <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>{conv.time}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 170 }}>{conv.lastMsg}</span>
                    {conv.unread > 0 && <span style={{ background: 'hsl(var(--accent))', color: '#fff', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', flexShrink: 0 }}>{conv.unread}</span>}
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
            {!active ? (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'hsl(var(--muted-foreground))' }}>
                <div style={{ textAlign: 'center' }}>
                  <MessageSquare size={40} style={{ margin: '0 auto 0.5rem', opacity: 0.2 }} />
                  <p style={{ fontSize: '0.85rem' }}>Bir konuşma seçin</p>
                </div>
              </div>
            ) : (
              <>
                <div style={{ padding: '1rem', borderBottom: '1px solid hsl(var(--border))', fontWeight: 600 }}>
                  {MOCK_CONVS.find(c => c.id === active)?.seller}
                </div>
                <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
                  <div style={{ maxWidth: 320, background: 'hsl(var(--muted))', borderRadius: 12, padding: '0.6rem 0.9rem', fontSize: '0.88rem', marginBottom: '0.5rem' }}>
                    {MOCK_CONVS.find(c => c.id === active)?.lastMsg}
                  </div>
                </div>
                <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid hsl(var(--border))', display: 'flex', gap: '0.5rem' }}>
                  <input value={input} onChange={e => setInput(e.target.value)} placeholder="Mesaj yaz…" className="cat-form-input" style={{ flex: 1 }} />
                  <button className="admin-btn-primary" style={{ padding: '0 1rem' }}><Send size={15} /></button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
