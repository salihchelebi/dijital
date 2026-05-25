import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, Phone } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  { q: 'Satın aldığım ürün nasıl teslim edilir?', a: 'Otomatik teslimatlı ürünler ödeme onayından saniyeler içinde e-postanıza veya panelinize iletilir. Manuel teslimatlı ürünler satıcı tarafından 24 saat içinde gönderilir.' },
  { q: 'Ürün çalışmazsa ne yapmalıyım?', a: 'Ürünü onaylamadan önce test edin. Sorun varsa sipariş sayfasından "Uyuşmazlık Aç" seçeneğini kullanın. Ekibimiz 24 saat içinde devreye girer.' },
  { q: 'Güvenli ödeme nasıl çalışır?', a: 'Ödemeniz önce Dijital Pazaryeri\'nin emanet hesabına geçer. Ürünü onaylamanızın ardından satıcıya aktarılır. Onay vermezseniz 7 gün içinde iade edilir.' },
  { q: 'Satıcı olmak için ne gerekir?', a: 'Kayıt olduktan sonra "Satıcı Paneli"nden başvurun. Kimlik doğrulama ve ürün incelemesinin ardından mağazanız 24-48 saat içinde aktif edilir.' },
  { q: 'Kupon kodu nasıl kullanılır?', a: 'Sepet sayfasında "Kupon Kodu" alanına kodunuzu girin ve uygulayın. İndirim otomatik olarak toplam tutara yansır.' },
  { q: 'Hangi ödeme yöntemleri kabul ediliyor?', a: 'Kredi/banka kartı, cüzdan bakiyesi ve banka havalesi ile ödeme yapabilirsiniz.' },
];

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="site-shell">
      <Header />
      <main style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: 800, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <HelpCircle size={22} style={{ color: 'hsl(var(--accent))' }} />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Yardım Merkezi</h1>
        </div>
        <p style={{ color: 'hsl(var(--muted-foreground))', marginBottom: '2rem', fontSize: '0.92rem' }}>Size nasıl yardımcı olabiliriz?</p>

        <h2 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>Sık Sorulan Sorular</h2>
        <div className="admin-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '2rem' }}>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? '1px solid hsl(var(--border))' : 'none' }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{ width: '100%', textAlign: 'left', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'transparent', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', color: 'inherit' }}
              >
                {faq.q}
                {open === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {open === i && (
                <div style={{ padding: '0 1.25rem 1rem', fontSize: '0.87rem', color: 'hsl(var(--muted-foreground))', lineHeight: 1.6 }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>

        <h2 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>Destek Al</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <MessageSquare size={28} style={{ color: 'hsl(var(--accent))', flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>Canlı Destek</div>
              <div style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>7/24 destek ekibimize ulaşın</div>
            </div>
          </div>
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <Phone size={28} style={{ color: 'hsl(var(--accent))', flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>Destek Talebi Aç</div>
              <div style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>24 saat içinde yanıt alın</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
