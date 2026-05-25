import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import {
  Users, Store, Package, ShoppingCart, TrendingUp, AlertTriangle,
  Clock, Activity, Bell, Menu, Eye, CheckCircle, XCircle, Scale,
  MoreHorizontal, Trash2, Edit, Ban, Shield, Star, Download,
  Plus, Search, Filter, RefreshCw, ChevronDown, PanelLeftClose, PanelLeft,
} from 'lucide-react';
import AdminSidebar, { type AdminSection } from '@/components/admin/AdminSidebar';
import RiskBadge from '@/components/admin/RiskBadge';
import StatusBadge from '@/components/admin/StatusBadge';
import CategorySection from '@/components/admin/CategorySection';
import BulkUploadSection from '@/components/admin/BulkUploadSection';
import UploadHistorySection from '@/components/admin/UploadHistorySection';
import { withImageFallback } from '@/lib/assets';

const GFX3 = '/assets/all/site-ready-webp-q95-ayni-klasor-yapisi/green-screen-ui-assetleri-seffaf-png-croplanmis3';
const PANEL = `${GFX3}/panel-ikonlari`;
const TRUST = `${GFX3}/odeme-cuzdan-guven`;

// ─── Mock data ───────────────────────────────────────────────────────────────

const MOCK_USERS = [
  { id: 'U1001', name: 'Ahmet Yılmaz', email: 'ahmet@mail.com', role: 'buyer', joined: '12.03.2025', orders: 24, balance: '₺450', risk: 'low' as const, status: 'active' as const },
  { id: 'U1002', name: 'Elif Kaya',    email: 'elif@mail.com',  role: 'seller', joined: '05.01.2025', orders: 0,  balance: '₺12,300', risk: 'low' as const, status: 'active' as const },
  { id: 'U1003', name: 'Mert Demir',  email: 'mert@mail.com',  role: 'buyer', joined: '20.04.2025', orders: 3,  balance: '₺80',  risk: 'medium' as const, status: 'active' as const },
  { id: 'U1004', name: 'Selin Arslan', email: 'selin@mail.com', role: 'buyer', joined: '10.02.2025', orders: 71, balance: '₺1,200', risk: 'high' as const, status: 'suspended' as const },
  { id: 'U1005', name: 'Can Öztürk',  email: 'can@mail.com',   role: 'seller', joined: '18.12.2024', orders: 0,  balance: '₺8,750', risk: 'low' as const, status: 'active' as const },
  { id: 'U1006', name: 'Zeynep Çelik', email: 'zeynep@mail.com', role: 'buyer', joined: '03.05.2025', orders: 9, balance: '₺220', risk: 'critical' as const, status: 'suspended' as const },
];

const MOCK_SELLERS = [
  { id: 'S001', store: 'GameVault TR',     name: 'Elif Kaya',    verified: true,  sales: 834, rating: 4.9, refundRate: '1.2%', complaints: 2,  balance: '₺12,300', status: 'active' as const },
  { id: 'S002', store: 'SteamPro',         name: 'Can Öztürk',  verified: true,  sales: 1240, rating: 4.7, refundRate: '2.1%', complaints: 5, balance: '₺8,750', status: 'active' as const },
  { id: 'S003', store: 'ValoPrime',        name: 'Ali Kılıç',   verified: false, sales: 42,  rating: 3.8, refundRate: '8.5%', complaints: 11, balance: '₺680',   status: 'pending' as const },
  { id: 'S004', store: 'DigitalHub',       name: 'Fatma Şahin', verified: true,  sales: 2100, rating: 4.8, refundRate: '0.9%', complaints: 3, balance: '₺24,500', status: 'active' as const },
  { id: 'S005', store: 'CodeMarket',       name: 'Burak Yıldız', verified: false, sales: 18, rating: 2.9, refundRate: '22%', complaints: 31, balance: '₺150',   status: 'suspended' as const },
];

const MOCK_PRODUCTS = [
  { id: 'P001', title: 'Valorant VP 1000',     category: 'Oyun Para', seller: 'GameVault TR', price: '₺89',  stock: 500, delivery: 'Otomatik',  riskScore: 12, status: 'active' as const,    date: '10.05.2025' },
  { id: 'P002', title: 'Steam Cüzdan 50₺',     category: 'Cüzdan',    seller: 'SteamPro',     price: '₺55',  stock: 200, delivery: 'Otomatik',  riskScore: 8,  status: 'active' as const,    date: '12.05.2025' },
  { id: 'P003', title: 'Minecraft Hesap',       category: 'Hesap',     seller: 'CodeMarket',   price: '₺320', stock: 12,  delivery: 'Manuel',    riskScore: 87, status: 'pending' as const,   date: '14.05.2025' },
  { id: 'P004', title: 'Xbox Game Pass 1 Ay',  category: 'Abonelik',  seller: 'DigitalHub',   price: '₺199', stock: 100, delivery: 'Otomatik',  riskScore: 5,  status: 'active' as const,    date: '15.05.2025' },
  { id: 'P005', title: 'Takipçi Paketi 10K',   category: 'Sosyal',    seller: 'ValoPrime',    price: '₺250', stock: 50,  delivery: 'Manuel',    riskScore: 98, status: 'rejected' as const,  date: '16.05.2025' },
  { id: 'P006', title: 'Windows 11 Pro',        category: 'Yazılım',   seller: 'DigitalHub',   price: '₺299', stock: 80,  delivery: 'Otomatik',  riskScore: 11, status: 'active' as const,    date: '17.05.2025' },
];

const MOCK_ORDERS = [
  { id: '#ORD-8821', buyer: 'Ahmet Y.', seller: 'GameVault TR', product: 'Valorant VP 1000', amount: '₺89',  payStatus: 'completed' as const, delivStatus: 'completed' as const, dispute: false, date: '25.05.2025' },
  { id: '#ORD-8820', buyer: 'Mert D.',  seller: 'SteamPro',     product: 'Steam Cüzdan 50₺', amount: '₺55', payStatus: 'completed' as const, delivStatus: 'completed' as const, dispute: false, date: '25.05.2025' },
  { id: '#ORD-8819', buyer: 'Selin A.', seller: 'ValoPrime',     product: 'Oyun Kodu',         amount: '₺99', payStatus: 'pending' as const,   delivStatus: 'pending' as const,   dispute: true,  date: '24.05.2025' },
  { id: '#ORD-8818', buyer: 'Zeynep Ç.',seller: 'DigitalHub',   product: 'Xbox Game Pass',    amount: '₺199',payStatus: 'completed' as const, delivStatus: 'completed' as const, dispute: false, date: '24.05.2025' },
  { id: '#ORD-8817', buyer: 'Can Ö.',   seller: 'CodeMarket',   product: 'Minecraft Hesap',   amount: '₺320',payStatus: 'pending' as const,   delivStatus: 'pending' as const,   dispute: true,  date: '23.05.2025' },
];

const MOCK_WITHDRAWALS = [
  { id: 'W-441', seller: 'GameVault TR', amount: '₺5,000', iban: 'TR** **** **** 4421', date: '24.05.2025', status: 'pending' as const, risk: 'low' as const },
  { id: 'W-440', seller: 'DigitalHub',   amount: '₺12,000',iban: 'TR** **** **** 8873', date: '24.05.2025', status: 'pending' as const, risk: 'low' as const },
  { id: 'W-439', seller: 'ValoPrime',    amount: '₺680',   iban: 'TR** **** **** 3311', date: '23.05.2025', status: 'pending' as const, risk: 'high' as const },
  { id: 'W-438', seller: 'SteamPro',     amount: '₺8,200', iban: 'TR** **** **** 5590', date: '22.05.2025', status: 'approved' as const, risk: 'low' as const },
  { id: 'W-437', seller: 'CodeMarket',   amount: '₺150',   iban: 'TR** **** **** 7722', date: '21.05.2025', status: 'rejected' as const, risk: 'critical' as const },
];

const MOCK_DISPUTES = [
  { id: 'D-221', order: '#ORD-8819', buyer: 'Selin A.', seller: 'ValoPrime',  reason: 'Kod çalışmadı',       status: 'open' as const,     date: '24.05.2025' },
  { id: 'D-220', order: '#ORD-8817', buyer: 'Can Ö.',   seller: 'CodeMarket', reason: 'Ürün gelmedi',        status: 'open' as const,     date: '23.05.2025' },
  { id: 'D-219', order: '#ORD-8810', buyer: 'Ahmet Y.', seller: 'GameVault', reason: 'Yanlış ürün geldi',   status: 'resolved' as const, date: '20.05.2025' },
];

const MOCK_SUPPORT = [
  { id: 'T-881', user: 'Mert Demir', topic: 'Ödeme alınamadı', priority: 'high', status: 'open' as const, last: '25.05.2025' },
  { id: 'T-880', user: 'Zeynep Çelik', topic: 'Hesabım askıya alındı', priority: 'critical', status: 'open' as const, last: '25.05.2025' },
  { id: 'T-879', user: 'Ahmet Yılmaz', topic: 'Kod geçersiz', priority: 'medium', status: 'answered' as const, last: '24.05.2025' },
  { id: 'T-878', user: 'Elif Kaya', topic: 'Para çekme onayı', priority: 'low', status: 'resolved' as const, last: '23.05.2025' },
];

const MOCK_BANNED_WORDS = [
  { id: 1, word: 'takipçi',      active: true,  matches: 12 },
  { id: 2, word: 'hack',         active: true,  matches: 5  },
  { id: 3, word: 'cheat',        active: true,  matches: 3  },
  { id: 4, word: 'aimbot',       active: true,  matches: 2  },
  { id: 5, word: 'wallhack',     active: true,  matches: 1  },
  { id: 6, word: 'crack',        active: true,  matches: 8  },
  { id: 7, word: 'keygen',       active: true,  matches: 4  },
  { id: 8, word: 'fake hesap',   active: false, matches: 0  },
  { id: 9, word: 'bahis',        active: true,  matches: 7  },
  { id: 10, word: 'kumar',       active: true,  matches: 3  },
];

const MOCK_LOGS = [
  { id: 'L-001', actor: 'admin@dp', action: 'Ürün onaylandı',       ip: '185.42.x.x', device: 'Chrome/Win', date: '25.05.2025 00:12', desc: 'P001 onaylandı' },
  { id: 'L-002', actor: 'admin@dp', action: 'Satıcı askıya alındı', ip: '185.42.x.x', device: 'Chrome/Win', date: '24.05.2025 22:41', desc: 'S005 CodeMarket' },
  { id: 'L-003', actor: 'system',   action: 'Sistem hatası',         ip: '—',          device: '—',          date: '24.05.2025 18:55', desc: 'DB bağlantısı timeout' },
  { id: 'L-004', actor: 'admin@dp', action: 'İade başlatıldı',       ip: '185.42.x.x', device: 'Chrome/Win', date: '24.05.2025 15:30', desc: 'ORD-8819 iade' },
  { id: 'L-005', actor: 'admin@dp', action: 'Yasaklı kelime eklendi',ip: '185.42.x.x', device: 'Chrome/Win', date: '23.05.2025 11:08', desc: 'wallhack eklendi' },
  { id: 'L-006', actor: 'admin@dp', action: 'Admin girişi',          ip: '185.42.x.x', device: 'Chrome/Win', date: '23.05.2025 09:00', desc: 'Başarılı giriş' },
];

// ─── Section Components ───────────────────────────────────────────────────────

function DashboardSection() {
  const stats = [
    { label: 'Toplam Kullanıcı',       value: '14,822', icon: <Users size={20} />,        color: 'stat-blue',   delta: '+124 bu hafta' },
    { label: 'Aktif Satıcı',           value: '1,243',  icon: <Store size={20} />,         color: 'stat-purple', delta: '+18 bu hafta' },
    { label: 'Toplam Ürün',            value: '38,540', icon: <Package size={20} />,       color: 'stat-teal',   delta: '+890 bu hafta' },
    { label: 'Bugünkü Sipariş',        value: '842',    icon: <ShoppingCart size={20} />,  color: 'stat-green',  delta: '+12% dün' },
    { label: 'Toplam Ciro',            value: '₺4.2M',  icon: <TrendingUp size={20} />,   color: 'stat-gold',   delta: '+8.3% bu ay' },
    { label: 'Bekleyen Uyuşmazlık',    value: '3',      icon: <Scale size={20} />,         color: 'stat-orange', delta: '2 yeni' },
    { label: 'İnceleme Bekleyen İlan', value: '14',     icon: <Clock size={20} />,         color: 'stat-yellow', delta: '4 acil' },
    { label: 'Riskli İşlem',           value: '7',      icon: <AlertTriangle size={20} />, color: 'stat-red',    delta: '2 kritik' },
  ];

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Dashboard</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><RefreshCw size={14} /> Yenile</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="admin-stat-grid">
        {stats.map(s => (
          <div key={s.label} className={`admin-stat-card ${s.color}`}>
            <div className="admin-stat-icon">{s.icon}</div>
            <div className="admin-stat-body">
              <div className="admin-stat-value">{s.value}</div>
              <div className="admin-stat-label">{s.label}</div>
              <div className="admin-stat-delta">{s.delta}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-dash-grid">
        {/* Recent orders */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Son Siparişler</span>
            <button className="admin-btn-ghost">Tümünü gör</button>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Sipariş No</th><th>Alıcı</th><th>Ürün</th><th>Tutar</th><th>Durum</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ORDERS.slice(0, 4).map(o => (
                <tr key={o.id}>
                  <td className="mono">{o.id}</td>
                  <td>{o.buyer}</td>
                  <td className="truncate max-w-32">{o.product}</td>
                  <td className="font-semibold">{o.amount}</td>
                  <td><StatusBadge status={o.payStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Risk alerts */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Risk Uyarıları</span>
            <span className="admin-nav-badge" style={{ background: '#ef4444' }}>7</span>
          </div>
          <div className="admin-risk-list">
            {[
              { msg: 'Aynı IP\'den 5 farklı hesap tespit edildi', level: 'critical' as const },
              { msg: 'CodeMarket — %22 iade oranı eşiği aşıldı', level: 'high' as const },
              { msg: 'ValoPrime — "takipçi" yasaklı kelime eşleşmesi', level: 'high' as const },
              { msg: 'Zeynep Çelik — kısa sürede 8 farklı ödeme girişimi', level: 'medium' as const },
            ].map((a, i) => (
              <div key={i} className="admin-risk-row">
                <AlertTriangle size={14} />
                <span>{a.msg}</span>
                <RiskBadge level={a.level} />
              </div>
            ))}
          </div>
        </div>

        {/* Review queue */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">İnceleme Kuyruğu</span>
            <button className="admin-btn-ghost">Tümünü gör</button>
          </div>
          <div className="space-y-2">
            {MOCK_PRODUCTS.filter(p => p.status === 'pending' || p.riskScore > 50).slice(0, 4).map(p => (
              <div key={p.id} className="admin-queue-row">
                <div>
                  <div className="font-medium text-sm">{p.title}</div>
                  <div className="text-xs text-muted">{p.seller} · {p.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  <RiskBadge level={p.riskScore > 80 ? 'critical' : p.riskScore > 50 ? 'high' : 'medium'} />
                  <button className="admin-btn-xs">İncele</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System status */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Sistem Durumu</span>
            <span className="status-badge status-green">Normal</span>
          </div>
          <div className="space-y-3">
            {[
              { name: 'API Sunucusu',    uptime: '99.98%', status: true },
              { name: 'Veritabanı',      uptime: '99.95%', status: true },
              { name: 'SMTP Servisi',    uptime: '97.20%', status: false },
              { name: 'Ödeme Gateway',   uptime: '99.99%', status: true },
              { name: 'AI Servisi',      uptime: '99.80%', status: true },
            ].map(s => (
              <div key={s.name} className="admin-system-row">
                <span className={`admin-system-dot ${s.status ? 'dot-green' : 'dot-red'}`} />
                <span className="flex-1 text-sm">{s.name}</span>
                <span className="text-xs text-muted">{s.uptime}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function UsersSection() {
  const [search, setSearch] = useState('');
  const filtered = MOCK_USERS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Kullanıcı Yönetimi</h2>
        <div className="admin-section-actions">
          <div className="admin-search-box">
            <Search size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Kullanıcı ara..." />
          </div>
          <button className="admin-btn-outline"><Download size={14} /> Dışa Aktar</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr>
            <th>ID</th><th>Ad / E-posta</th><th>Rol</th><th>Kayıt</th>
            <th>Sipariş</th><th>Bakiye</th><th>Risk</th><th>Durum</th><th>İşlemler</th>
          </tr></thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td className="mono text-xs">{u.id}</td>
                <td>
                  <div className="font-medium text-sm">{u.name}</div>
                  <div className="text-xs text-muted">{u.email}</div>
                </td>
                <td><span className={`role-badge role-${u.role}`}>{u.role}</span></td>
                <td className="text-xs text-muted">{u.joined}</td>
                <td className="text-center">{u.orders}</td>
                <td className="font-semibold text-sm">{u.balance}</td>
                <td><RiskBadge level={u.risk} /></td>
                <td><StatusBadge status={u.status} /></td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn" title="Detay"><Eye size={14} /></button>
                    <button className="admin-action-btn" title="Düzenle"><Edit size={14} /></button>
                    <button className="admin-action-btn admin-action-danger" title="Askıya al"><Ban size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SellersSection() {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Satıcı Yönetimi</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><Filter size={14} /> Filtrele</button>
          <button className="admin-btn-outline"><Download size={14} /> Dışa Aktar</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr>
            <th>Mağaza</th><th>Satıcı</th><th>Doğrulama</th><th>Satış</th>
            <th>Puan</th><th>İade %</th><th>Şikayet</th><th>Bakiye</th><th>Durum</th><th>İşlemler</th>
          </tr></thead>
          <tbody>
            {MOCK_SELLERS.map(s => (
              <tr key={s.id}>
                <td className="font-semibold text-sm">{s.store}</td>
                <td className="text-sm text-muted">{s.name}</td>
                <td>
                  {s.verified
                    ? <span className="status-badge status-green">Onaylı</span>
                    : <span className="status-badge status-yellow">Bekliyor</span>}
                </td>
                <td className="text-center">{s.sales}</td>
                <td><span className="flex items-center gap-1"><Star size={12} className="text-yellow-500" /> {s.rating}</span></td>
                <td className={parseFloat(s.refundRate) > 10 ? 'text-red-500 font-bold' : ''}>{s.refundRate}</td>
                <td className={s.complaints > 10 ? 'text-red-500 font-bold' : ''}>{s.complaints}</td>
                <td className="font-semibold text-sm">{s.balance}</td>
                <td><StatusBadge status={s.status} /></td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn" title="İncele"><Eye size={14} /></button>
                    <button className="admin-action-btn" title="Uyar"><AlertTriangle size={14} /></button>
                    <button className="admin-action-btn admin-action-danger" title="Askıya al"><Ban size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductsSection({ title }: { title: string }) {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">{title}</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><Filter size={14} /> Filtrele</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr>
            <th>Ürün / Başlık</th><th>Kategori</th><th>Satıcı</th><th>Fiyat</th>
            <th>Stok</th><th>Teslimat</th><th>Risk Skoru</th><th>Durum</th><th>Tarih</th><th>İşlemler</th>
          </tr></thead>
          <tbody>
            {MOCK_PRODUCTS.map(p => (
              <tr key={p.id}>
                <td className="font-medium text-sm">{p.title}</td>
                <td className="text-xs text-muted">{p.category}</td>
                <td className="text-xs">{p.seller}</td>
                <td className="font-semibold">{p.price}</td>
                <td className="text-center">{p.stock}</td>
                <td className="text-xs">{p.delivery}</td>
                <td>
                  <div className="flex items-center gap-1">
                    <div className="risk-bar">
                      <div className="risk-bar-fill" style={{ width: `${p.riskScore}%`, background: p.riskScore > 80 ? '#ef4444' : p.riskScore > 40 ? '#f59e0b' : '#22c55e' }} />
                    </div>
                    <span className="text-xs">{p.riskScore}</span>
                  </div>
                </td>
                <td><StatusBadge status={p.status} /></td>
                <td className="text-xs text-muted">{p.date}</td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn admin-action-success" title="Onayla"><CheckCircle size={14} /></button>
                    <button className="admin-action-btn admin-action-danger" title="Reddet"><XCircle size={14} /></button>
                    <button className="admin-action-btn" title="Düzenle"><Edit size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersSection() {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Sipariş Yönetimi</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><Download size={14} /> Dışa Aktar</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr>
            <th>Sipariş No</th><th>Alıcı</th><th>Satıcı</th><th>Ürün</th>
            <th>Tutar</th><th>Ödeme</th><th>Teslimat</th><th>Uyuşmazlık</th><th>Tarih</th><th>İşlemler</th>
          </tr></thead>
          <tbody>
            {MOCK_ORDERS.map(o => (
              <tr key={o.id}>
                <td className="mono text-xs">{o.id}</td>
                <td className="text-sm">{o.buyer}</td>
                <td className="text-sm">{o.seller}</td>
                <td className="text-xs max-w-28 truncate">{o.product}</td>
                <td className="font-semibold">{o.amount}</td>
                <td><StatusBadge status={o.payStatus} /></td>
                <td><StatusBadge status={o.delivStatus} /></td>
                <td>{o.dispute ? <span className="status-badge status-red">Var</span> : <span className="text-muted text-xs">—</span>}</td>
                <td className="text-xs text-muted">{o.date}</td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn"><Eye size={14} /></button>
                    <button className="admin-action-btn"><MoreHorizontal size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PaymentsSection() {
  const items = [
    { label: 'Toplam Ödeme',        value: '₺4,240,500', icon: <TrendingUp size={20} />, color: 'stat-green' },
    { label: 'Bekleyen Ödeme',      value: '₺18,400',    icon: <Clock size={20} />,       color: 'stat-yellow' },
    { label: 'Escrow / Havuz',      value: '₺94,320',    icon: <Shield size={20} />,      color: 'stat-blue' },
    { label: 'İade Edilen Tutar',   value: '₺12,080',    icon: <RefreshCw size={20} />,   color: 'stat-orange' },
  ];
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Ödeme Yönetimi</h2>
      </div>
      <div className="admin-stat-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
        {items.map(s => (
          <div key={s.label} className={`admin-stat-card ${s.color}`}>
            <div className="admin-stat-icon">{s.icon}</div>
            <div className="admin-stat-body">
              <div className="admin-stat-value">{s.value}</div>
              <div className="admin-stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="admin-card" style={{ marginTop: '1.5rem' }}>
        <div className="admin-card-header"><span className="admin-card-title">Şüpheli Ödeme Listesi</span></div>
        <table className="admin-table">
          <thead><tr><th>İşlem ID</th><th>Kullanıcı</th><th>Tutar</th><th>Sebep</th><th>Risk</th><th>İşlemler</th></tr></thead>
          <tbody>
            {[
              { id: 'TX-9921', user: 'Zeynep Çelik', amount: '₺2,400', reason: 'Kısa sürede çoklu ödeme girişimi', risk: 'critical' as const },
              { id: 'TX-9918', user: 'Selin Arslan',  amount: '₺850',  reason: 'VPN tespit edildi', risk: 'high' as const },
              { id: 'TX-9910', user: 'Bilinmeyen',    amount: '₺12,000', reason: 'Beklenmedik büyük tutar', risk: 'medium' as const },
            ].map(t => (
              <tr key={t.id}>
                <td className="mono text-xs">{t.id}</td>
                <td>{t.user}</td>
                <td className="font-semibold">{t.amount}</td>
                <td className="text-xs text-muted">{t.reason}</td>
                <td><RiskBadge level={t.risk} /></td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn"><Eye size={14} /></button>
                    <button className="admin-action-btn admin-action-danger"><AlertTriangle size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function WithdrawalsSection() {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Para Çekme Talepleri</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><Filter size={14} /> Filtrele</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr>
            <th>Talep ID</th><th>Satıcı</th><th>Tutar</th><th>IBAN</th>
            <th>Tarih</th><th>Risk</th><th>Durum</th><th>İşlemler</th>
          </tr></thead>
          <tbody>
            {MOCK_WITHDRAWALS.map(w => (
              <tr key={w.id}>
                <td className="mono text-xs">{w.id}</td>
                <td className="font-medium text-sm">{w.seller}</td>
                <td className="font-semibold">{w.amount}</td>
                <td className="mono text-xs text-muted">{w.iban}</td>
                <td className="text-xs text-muted">{w.date}</td>
                <td><RiskBadge level={w.risk} /></td>
                <td><StatusBadge status={w.status} /></td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn admin-action-success" title="Onayla"><CheckCircle size={14} /></button>
                    <button className="admin-action-btn admin-action-danger" title="Reddet"><XCircle size={14} /></button>
                    <button className="admin-action-btn" title="İncele"><Eye size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DisputesSection() {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Uyuşmazlık Merkezi</h2>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr>
            <th>Uyuşmazlık ID</th><th>Sipariş</th><th>Alıcı</th><th>Satıcı</th><th>Sebep</th><th>Durum</th><th>Tarih</th><th>İşlemler</th>
          </tr></thead>
          <tbody>
            {MOCK_DISPUTES.map(d => (
              <tr key={d.id}>
                <td className="mono text-xs">{d.id}</td>
                <td className="mono text-xs">{d.order}</td>
                <td className="text-sm">{d.buyer}</td>
                <td className="text-sm">{d.seller}</td>
                <td className="text-xs">{d.reason}</td>
                <td><StatusBadge status={d.status} /></td>
                <td className="text-xs text-muted">{d.date}</td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn"><Eye size={14} /></button>
                    <button className="admin-action-btn admin-action-success" title="İade"><RefreshCw size={14} /></button>
                    <button className="admin-action-btn"><MoreHorizontal size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="admin-dispute-solutions">
          <div className="admin-card-header"><span className="admin-card-title">Çözüm Seçenekleri (seçili uyuşmazlık için)</span></div>
          <div className="admin-solution-grid">
            {['İade Et', 'Yeniden Teslimat', 'Satıcıdan Savunma', 'Alıcıdan Kanıt', 'Siparişi Tamamla', 'Satıcıyı Uyar', 'Mağazayı Askıya Al'].map(s => (
              <button key={s} className="admin-btn-outline" style={{ fontSize: '0.78rem' }}>{s}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SupportSection() {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Destek Talepleri</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><Filter size={14} /> Filtrele</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr>
            <th>Talep ID</th><th>Kullanıcı</th><th>Konu</th><th>Öncelik</th><th>Durum</th><th>Son Mesaj</th><th>İşlemler</th>
          </tr></thead>
          <tbody>
            {MOCK_SUPPORT.map(t => (
              <tr key={t.id}>
                <td className="mono text-xs">{t.id}</td>
                <td className="text-sm">{t.user}</td>
                <td className="text-sm">{t.topic}</td>
                <td>
                  <span className={`priority-badge priority-${t.priority}`}>{t.priority}</span>
                </td>
                <td><StatusBadge status={t.status} /></td>
                <td className="text-xs text-muted">{t.last}</td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn"><Eye size={14} /></button>
                    <button className="admin-action-btn"><Edit size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BannedWordsSection() {
  const [words, setWords] = useState(MOCK_BANNED_WORDS);
  const [newWord, setNewWord] = useState('');

  const addWord = () => {
    if (!newWord.trim()) return;
    setWords(w => [...w, { id: Date.now(), word: newWord.trim(), active: true, matches: 0 }]);
    setNewWord('');
  };
  const toggle = (id: number) => setWords(w => w.map(x => x.id === id ? { ...x, active: !x.active } : x));
  const remove = (id: number) => setWords(w => w.filter(x => x.id !== id));

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Yasaklı Kelime Yönetimi</h2>
      </div>
      <div className="admin-card">
        <div className="admin-card-header">
          <span className="admin-card-title">Yeni Kelime Ekle</span>
        </div>
        <div className="admin-word-add">
          <input value={newWord} onChange={e => setNewWord(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addWord()}
            placeholder="Yasaklanacak kelime veya ifade..." className="admin-word-input" />
          <button onClick={addWord} className="admin-btn-primary"><Plus size={15} /> Ekle</button>
        </div>
        <table className="admin-table" style={{ marginTop: '1rem' }}>
          <thead><tr><th>#</th><th>Kelime</th><th>Eşleşme</th><th>Durum</th><th>İşlemler</th></tr></thead>
          <tbody>
            {words.map(w => (
              <tr key={w.id}>
                <td className="text-xs text-muted">{w.id}</td>
                <td className="font-mono font-bold">{w.word}</td>
                <td className="text-center">{w.matches}</td>
                <td>
                  <button onClick={() => toggle(w.id)} className={`toggle-btn ${w.active ? 'toggle-on' : 'toggle-off'}`}>
                    {w.active ? 'Aktif' : 'Pasif'}
                  </button>
                </td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn" title="Eşleşen ilanlar"><Search size={14} /></button>
                    <button onClick={() => remove(w.id)} className="admin-action-btn admin-action-danger" title="Sil"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RiskReportsSection() {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Risk Raporları</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><Download size={14} /> Rapor İndir</button>
        </div>
      </div>
      <div className="admin-risk-grid">
        {[
          { title: 'Aynı IP\'den Çoklu Hesap',     items: ['185.42.x.x → 5 hesap (Zeynep, Selin, Ali...)'], risk: 'critical' as const },
          { title: 'Yüksek İade Oranı',             items: ['CodeMarket → %22', 'ValoPrime → %8.5'],          risk: 'high' as const },
          { title: 'Çok Şikayet Alan Satıcılar',   items: ['CodeMarket → 31 şikayet', 'ValoPrime → 11 şikayet'], risk: 'high' as const },
          { title: 'Şüpheli Ödeme Davranışı',      items: ['Zeynep Ç. → 8 hatalı giriş', 'TX-9921 → VPN'],  risk: 'critical' as const },
          { title: 'Yasaklı Kelime Eşleşmeleri',   items: ['crack → 8 ilan', 'takipçi → 12 ilan'],            risk: 'medium' as const },
          { title: 'Çok İade İsteyen Alıcılar',    items: ['Selin A. → 14 iade talebi son 30 gün'],           risk: 'high' as const },
        ].map(r => (
          <div key={r.title} className="admin-risk-card">
            <div className="admin-risk-card-header">
              <AlertTriangle size={16} />
              <span>{r.title}</span>
              <RiskBadge level={r.risk} />
            </div>
            <ul className="admin-risk-items">
              {r.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogsSection() {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">Sistem Logları</h2>
        <div className="admin-section-actions">
          <button className="admin-btn-outline"><Download size={14} /> İndir</button>
          <button className="admin-btn-outline"><Filter size={14} /> Filtrele</button>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Log ID</th><th>Kullanıcı/Admin</th><th>İşlem</th><th>IP</th><th>Cihaz</th><th>Tarih</th><th>Açıklama</th></tr></thead>
          <tbody>
            {MOCK_LOGS.map(l => (
              <tr key={l.id}>
                <td className="mono text-xs">{l.id}</td>
                <td className="text-xs font-mono">{l.actor}</td>
                <td className="text-sm font-medium">{l.action}</td>
                <td className="mono text-xs text-muted">{l.ip}</td>
                <td className="text-xs text-muted">{l.device}</td>
                <td className="text-xs text-muted whitespace-nowrap">{l.date}</td>
                <td className="text-xs text-muted">{l.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PlaceholderSection({ title }: { title: string }) {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">{title}</h2>
      </div>
      <div className="admin-card admin-placeholder">
        <Activity size={40} className="text-muted" />
        <p className="text-muted">Bu bölüm yakında aktif olacak.</p>
        <p className="text-xs text-muted">Backend bağlandığında gerçek veriler burada görünecek.</p>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [active, setActive] = useState<AdminSection>('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
      setLocation('/admin/login');
    }
  }, []);

  const renderSection = () => {
    switch (active) {
      case 'dashboard':   return <DashboardSection />;
      case 'users':       return <UsersSection />;
      case 'sellers':     return <SellersSection />;
      case 'products':    return <ProductsSection title="Ürün Yönetimi" />;
      case 'listings':    return <ProductsSection title="İlan Denetimi" />;
      case 'orders':      return <OrdersSection />;
      case 'payments':    return <PaymentsSection />;
      case 'withdrawals': return <WithdrawalsSection />;
      case 'disputes':    return <DisputesSection />;
      case 'support':     return <SupportSection />;
      case 'bannedwords': return <BannedWordsSection />;
      case 'riskreports':   return <RiskReportsSection />;
      case 'logs':          return <LogsSection />;
      case 'categories':    return <CategorySection />;
      case 'bulkupload':    return <BulkUploadSection isAdmin={true} />;
      case 'uploadhistory': return <UploadHistorySection isAdmin={true} />;
      default:
        const titles: Partial<Record<AdminSection, string>> = {
          reviews: 'Yorum Denetimi', campaigns: 'Kampanya / Kupon Yönetimi',
          seo: 'SEO Sayfa Yönetimi', ai: 'AI Asistan Ayarları',
          api: 'API İstemcileri', settings: 'Ayarlar',
        };
        return <PlaceholderSection title={titles[active] ?? active} />;
    }
  };

  return (
    <div className="admin-shell">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="admin-mobile-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`admin-sidebar-wrap${mobileOpen ? ' admin-sidebar-mobile-open' : ''}`}>
        <AdminSidebar
          active={active}
          onSelect={(s) => { setActive(s); setMobileOpen(false); }}
          collapsed={collapsed}
        />
      </div>

      {/* Main */}
      <div className="admin-main">
        {/* Top bar */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button className="admin-topbar-btn" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle menu" style={{ display: 'none' }} id="admin-mobile-toggle">
              <Menu size={20} />
            </button>
            <button className="admin-topbar-btn" onClick={() => setCollapsed(v => !v)} aria-label="Collapse sidebar">
              {collapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <div className="admin-breadcrumb">
              <span>Admin</span>
              <span>/</span>
              <span className="admin-breadcrumb-active">{active.charAt(0).toUpperCase() + active.slice(1)}</span>
            </div>
          </div>
          <div className="admin-topbar-right">
            <button className="admin-topbar-btn" aria-label="Bildirimler">
              <Bell size={18} />
              <span className="admin-notif-dot" />
            </button>
            <div className="admin-topbar-user">
              <div className="admin-user-avatar">A</div>
              <span>Admin</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="admin-content">
          {renderSection()}
        </div>
      </div>
    </div>
  );
}
