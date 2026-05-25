import React from 'react';
import {
  LayoutDashboard, Users, Store, Package, ClipboardList, ShoppingCart,
  CreditCard, Banknote, Scale, HeadphonesIcon, MessageSquare, Ban,
  ShieldAlert, Tag, Search, Bot, Key, ScrollText, Settings, LogOut,
  ChevronRight, FolderOpen, FileSpreadsheet, History,
} from 'lucide-react';
import { useLocation } from 'wouter';

export type AdminSection =
  | 'dashboard' | 'users' | 'sellers'
  | 'categories' | 'products' | 'bulkupload' | 'uploadhistory'
  | 'listings' | 'orders' | 'payments' | 'withdrawals' | 'disputes' | 'support'
  | 'reviews' | 'bannedwords' | 'riskreports' | 'campaigns'
  | 'seo' | 'ai' | 'api' | 'logs' | 'settings';

type NavItem = {
  id: AdminSection;
  label: string;
  icon: React.ReactNode;
  badge?: number;
  group?: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',     label: 'Dashboard',              icon: <LayoutDashboard size={17} /> },
  { id: 'users',         label: 'Kullanıcı Yönetimi',    icon: <Users size={17} /> },
  { id: 'sellers',       label: 'Satıcı Yönetimi',       icon: <Store size={17} /> },
  { id: 'categories',    label: 'Kategori Yönetimi',     icon: <FolderOpen size={17} />, group: 'Ürün' },
  { id: 'products',      label: 'Ürün Yönetimi',         icon: <Package size={17} /> },
  { id: 'bulkupload',    label: 'Toplu Ürün Yükle',      icon: <FileSpreadsheet size={17} /> },
  { id: 'uploadhistory', label: 'Yükleme Geçmişi',       icon: <History size={17} /> },
  { id: 'listings',      label: 'İlan Denetimi',          icon: <ClipboardList size={17} />, badge: 14, group: 'Pazaryeri' },
  { id: 'orders',        label: 'Sipariş Yönetimi',      icon: <ShoppingCart size={17} /> },
  { id: 'payments',      label: 'Ödeme Yönetimi',        icon: <CreditCard size={17} /> },
  { id: 'withdrawals',   label: 'Para Çekme Talepleri',  icon: <Banknote size={17} />, badge: 5 },
  { id: 'disputes',      label: 'Uyuşmazlıklar',         icon: <Scale size={17} />, badge: 3 },
  { id: 'support',       label: 'Destek Talepleri',      icon: <HeadphonesIcon size={17} />, badge: 8 },
  { id: 'reviews',       label: 'Yorum Denetimi',        icon: <MessageSquare size={17} /> },
  { id: 'bannedwords',   label: 'Yasaklı Kelimeler',     icon: <Ban size={17} />, group: 'Güvenlik' },
  { id: 'riskreports',   label: 'Risk Raporları',        icon: <ShieldAlert size={17} /> },
  { id: 'campaigns',     label: 'Kampanya / Kupon',      icon: <Tag size={17} />, group: 'Pazarlama' },
  { id: 'seo',           label: 'SEO Sayfa Yönetimi',   icon: <Search size={17} /> },
  { id: 'ai',            label: 'AI Asistan Ayarları',  icon: <Bot size={17} /> },
  { id: 'api',           label: 'API İstemcileri',       icon: <Key size={17} />, group: 'Sistem' },
  { id: 'logs',          label: 'Sistem Logları',        icon: <ScrollText size={17} /> },
  { id: 'settings',      label: 'Ayarlar',               icon: <Settings size={17} /> },
];

type Props = {
  active: AdminSection;
  onSelect: (s: AdminSection) => void;
  collapsed: boolean;
};

export default function AdminSidebar({ active, onSelect, collapsed }: Props) {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('role');
    setLocation('/admin/login');
  };

  return (
    <aside className={`admin-sidebar${collapsed ? ' admin-sidebar-collapsed' : ''}`}>
      <div className="admin-sidebar-brand">
        <span className="brand-mark" style={{ width: 34, height: 34, fontSize: '0.8rem', flexShrink: 0 }}>DP</span>
        {!collapsed && (
          <div className="admin-sidebar-brand-text">
            <span className="admin-sidebar-brand-name">Dijital Pazaryeri</span>
            <span className="admin-sidebar-brand-role">Admin Panel</span>
          </div>
        )}
      </div>

      <nav className="admin-sidebar-nav">
        {NAV_ITEMS.map((item, idx) => {
          const prevItem = NAV_ITEMS[idx - 1];
          const showGroupLabel = !collapsed && item.group && item.group !== prevItem?.group;
          return (
            <React.Fragment key={item.id}>
              {showGroupLabel && (
                <div className="admin-nav-group-label">{item.group}</div>
              )}
              <button
                className={`admin-nav-item${active === item.id ? ' admin-nav-active' : ''}`}
                onClick={() => onSelect(item.id)}
                title={collapsed ? item.label : undefined}
              >
                <span className="admin-nav-icon">{item.icon}</span>
                {!collapsed && <span className="admin-nav-label">{item.label}</span>}
                {!collapsed && item.badge ? (
                  <span className="admin-nav-badge">{item.badge}</span>
                ) : null}
                {!collapsed && active === item.id && <ChevronRight size={13} className="admin-nav-arrow" />}
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      <div className="admin-sidebar-footer">
        <button className="admin-nav-item admin-nav-logout" onClick={handleLogout} title={collapsed ? 'Çıkış Yap' : undefined}>
          <span className="admin-nav-icon"><LogOut size={17} /></span>
          {!collapsed && <span className="admin-nav-label">Çıkış Yap</span>}
        </button>
      </div>
    </aside>
  );
}
