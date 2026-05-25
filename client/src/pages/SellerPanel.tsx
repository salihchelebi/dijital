import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import {
  LayoutDashboard, Package, FileSpreadsheet, History, LogOut,
  Plus, Edit, Eye, ToggleRight, ToggleLeft, Search,
  ChevronRight, TrendingUp, ShoppingCart, Star, AlertTriangle, ChevronDown,
  Bell, Menu, X, PanelLeftClose, PanelLeft,
} from 'lucide-react';
import BulkUploadSection from '@/components/admin/BulkUploadSection';
import UploadHistorySection from '@/components/admin/UploadHistorySection';

type SellerSection = 'dashboard' | 'products' | 'bulkupload' | 'uploadhistory';

const NAV: { id: SellerSection; label: string; icon: React.ReactNode; badge?: number }[] = [
  { id: 'dashboard',    label: 'Mağazam',            icon: <LayoutDashboard size={17} /> },
  { id: 'products',     label: 'Ürünlerim',          icon: <Package size={17} />, badge: 6 },
  { id: 'bulkupload',   label: 'Toplu Ürün Yükle',   icon: <FileSpreadsheet size={17} /> },
  { id: 'uploadhistory',label: 'Yükleme Geçmişim',   icon: <History size={17} /> },
];

const MOCK_MY_PRODUCTS = [
  { id: 'P001', title: 'Valorant VP 1000',    category: 'Oyun Para', price: '₺89',  stock: 500, status: 'active' as const,   date: '10.05.2025' },
  { id: 'P002', title: 'Steam Cüzdan 50₺',   category: 'Cüzdan',    price: '₺55',  stock: 200, status: 'active' as const,   date: '12.05.2025' },
  { id: 'P003', title: 'Valorant VP 2100',    category: 'Oyun Para', price: '₺179', stock: 300, status: 'active' as const,   date: '13.05.2025' },
  { id: 'P004', title: 'Steam Cüzdan 100₺',  category: 'Cüzdan',    price: '₺109', stock: 150, status: 'pending' as const,  date: '15.05.2025' },
  { id: 'P005', title: 'Riot Points 650',     category: 'Oyun Para', price: '₺49',  stock: 400, status: 'active' as const,   date: '16.05.2025' },
  { id: 'P006', title: 'Steam Cüzdan 25₺',   category: 'Cüzdan',    price: '₺29',  stock: 0,   status: 'inactive' as const, date: '17.05.2025' },
];

const STATUS_LABEL: Record<string, { cls: string; text: string }> = {
  active:   { cls: 'status-badge status-green',  text: 'Aktif' },
  pending:  { cls: 'status-badge status-yellow', text: 'İncelemede' },
  inactive: { cls: 'status-badge status-red',    text: 'Pasif' },
  rejected: { cls: 'status-badge status-red',    text: 'Reddedildi' },
};

function StoreDashboard({ storeName }: { storeName: string }) {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Mağazam — {storeName}</h2>
      </div>

      <div className="admin-stat-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
        {[
          { label: 'Toplam Ürün',      value: '6',       color: 'stat-blue',   icon: <Package size={20} /> },
          { label: 'Bu Ay Satış',      value: '834',     color: 'stat-green',  icon: <ShoppingCart size={20} /> },
          { label: 'Toplam Kazanç',    value: '₺12,300', color: 'stat-gold',   icon: <TrendingUp size={20} /> },
          { label: 'Ortalama Puan',    value: '4.9 ⭐',  color: 'stat-purple', icon: <Star size={20} /> },
        ].map(s => (
          <div key={s.label} className={`admin-stat-card ${s.color}`}>
            <div className="admin-stat-icon">{s.icon}</div>
            <div className="admin-stat-body">
              <div className="admin-stat-value">{s.value}</div>
              <div className="admin-stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-card" style={{ marginTop: '1.25rem' }}>
        <div className="admin-card-header">
          <span className="admin-card-title">Mağaza Bilgileri</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', fontSize: '0.85rem' }}>
          {[
            { label: 'Mağaza Adı', value: storeName },
            { label: 'Durum', value: '✅ Doğrulanmış Satıcı' },
            { label: 'Kayıt Tarihi', value: '12.03.2024' },
            { label: 'İade Oranı', value: '1.2%' },
            { label: 'Şikayet Sayısı', value: '2' },
            { label: 'Cüzdan Bakiyesi', value: '₺12,300' },
          ].map(f => (
            <div key={f.label} style={{ padding: '0.6rem 0.75rem', background: 'hsl(var(--muted)/0.5)', borderRadius: '0.5rem' }}>
              <div style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.72rem', marginBottom: '0.2rem' }}>{f.label}</div>
              <div style={{ fontWeight: 600, color: 'hsl(var(--foreground))' }}>{f.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bulk-info-banner" style={{ marginTop: '1.25rem' }}>
        <AlertTriangle size={15} />
        <span>Kategori oluşturma yetkisi bulunmamaktadır. Sadece admin tarafından açılmış kategoriler kullanılabilir.</span>
      </div>
    </div>
  );
}

function MyProductsSection() {
  const [products, setProducts] = useState(MOCK_MY_PRODUCTS);
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string) => {
    setProducts(ps => ps.map(p => p.id === id
      ? { ...p, status: p.status === 'active' ? 'inactive' as const : 'active' as const }
      : p));
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Ürünlerim</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-primary"><Plus size={14} /> Ürün Ekle</button>
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div className="admin-search-box">
          <Search size={14} />
          <input placeholder="Ürün ara…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Ürün Adı</th>
              <th>Kategori</th>
              <th>Fiyat</th>
              <th>Stok</th>
              <th>Eklenme</th>
              <th>Durum</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const st = STATUS_LABEL[p.status];
              return (
                <tr key={p.id}>
                  <td style={{ fontWeight: 500 }}>{p.title}</td>
                  <td className="text-muted">{p.category}</td>
                  <td className="mono">{p.price}</td>
                  <td className="mono" style={{ color: p.stock === 0 ? '#ef4444' : 'hsl(var(--foreground))' }}>
                    {p.stock === 0 ? 'Tükendi' : p.stock}
                  </td>
                  <td className="text-muted" style={{ fontSize: '0.78rem' }}>{p.date}</td>
                  <td><span className={st.cls}>{st.text}</span></td>
                  <td>
                    <div className="admin-actions">
                      <button className="admin-action-btn" title="Önizle"><Eye size={13} /></button>
                      <button className="admin-action-btn" title="Düzenle"><Edit size={13} /></button>
                      <button
                        className="admin-action-btn"
                        title={p.status === 'active' ? 'Pasife Al' : 'Aktif Yap'}
                        onClick={() => toggleStatus(p.id)}
                      >
                        {p.status === 'active' ? <ToggleRight size={13} style={{ color: 'hsl(151 72% 42%)' }} /> : <ToggleLeft size={13} />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function SellerPanel() {
  const [, setLocation] = useLocation();
  const [active, setActive] = useState<SellerSection>('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const STORE_NAME = 'GameVault TR';
  const SELLER_EMAIL = 'elif@gamevault.com';

  useEffect(() => {
    const role = localStorage.getItem('sellerRole');
    if (role !== 'seller') setLocation('/login');
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem('sellerRole');
    setLocation('/login');
  };

  const SECTION_LABELS: Record<SellerSection, string> = {
    dashboard: 'Mağazam', products: 'Ürünlerim',
    bulkupload: 'Toplu Yükle', uploadhistory: 'Geçmiş',
  };

  const renderSection = () => {
    switch (active) {
      case 'dashboard':    return <StoreDashboard storeName={STORE_NAME} />;
      case 'products':     return <MyProductsSection />;
      case 'bulkupload':   return <BulkUploadSection isAdmin={false} storeName={STORE_NAME} />;
      case 'uploadhistory':return <UploadHistorySection isAdmin={false} />;
    }
  };

  return (
    <div className="admin-shell">
      {mobileOpen && <div className="admin-mobile-overlay" onClick={() => setMobileOpen(false)} />}

      {/* Sidebar */}
      <div className={`admin-sidebar-wrap${mobileOpen ? ' admin-sidebar-mobile-open' : ''}`}>
        <aside className={`admin-sidebar${collapsed ? ' admin-sidebar-collapsed' : ''}`}>
          <div className="admin-sidebar-brand">
            <span className="brand-mark" style={{ width: 34, height: 34, fontSize: '0.75rem', flexShrink: 0 }}>GV</span>
            {!collapsed && (
              <div className="admin-sidebar-brand-text">
                <span className="admin-sidebar-brand-name">{STORE_NAME}</span>
                <span className="admin-sidebar-brand-role">Satıcı Paneli</span>
              </div>
            )}
          </div>

          <nav className="admin-sidebar-nav">
            {NAV.map(item => (
              <button
                key={item.id}
                className={`admin-nav-item${active === item.id ? ' admin-nav-active' : ''}`}
                onClick={() => { setActive(item.id); setMobileOpen(false); }}
                title={collapsed ? item.label : undefined}
              >
                <span className="admin-nav-icon">{item.icon}</span>
                {!collapsed && <span className="admin-nav-label">{item.label}</span>}
                {!collapsed && item.badge ? <span className="admin-nav-badge">{item.badge}</span> : null}
                {!collapsed && active === item.id && <ChevronRight size={13} className="admin-nav-arrow" />}
              </button>
            ))}
          </nav>

          <div className="admin-sidebar-footer">
            <button className="admin-nav-item admin-nav-logout" onClick={handleLogout} title={collapsed ? 'Çıkış Yap' : undefined}>
              <span className="admin-nav-icon"><LogOut size={17} /></span>
              {!collapsed && <span className="admin-nav-label">Çıkış Yap</span>}
            </button>
          </div>
        </aside>
      </div>

      {/* Main */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button className="admin-topbar-btn" onClick={() => setMobileOpen(v => !v)} style={{ display: 'none' }} id="seller-mobile-toggle">
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <button className="admin-topbar-btn" onClick={() => setCollapsed(v => !v)}>
              {collapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <div className="admin-breadcrumb">
              <span>Satıcı</span><span>/</span>
              <span className="admin-breadcrumb-active">{SECTION_LABELS[active]}</span>
            </div>
          </div>
          <div className="admin-topbar-right">
            <button className="admin-topbar-btn"><Bell size={18} /></button>
            <div className="admin-topbar-user">
              <div className="admin-user-avatar" style={{ background: 'hsl(174 76% 42%)' }}>E</div>
              <span style={{ fontSize: '0.78rem' }}>Elif K.</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>
        <div className="admin-content">{renderSection()}</div>
      </div>
    </div>
  );
}

