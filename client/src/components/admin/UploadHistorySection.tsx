import { useState } from 'react';
import { History, CheckCircle, XCircle, Clock, Eye, Download, ChevronDown, ChevronUp } from 'lucide-react';

interface UploadRecord {
  id: string;
  fileName: string;
  uploader: string;
  uploaderRole: 'admin' | 'seller';
  sellerName?: string;
  totalRows: number;
  successCount: number;
  errorCount: number;
  date: string;
  time: string;
  status: 'completed' | 'partial' | 'failed';
}

const MOCK_HISTORY: UploadRecord[] = [
  { id: 'UL-081', fileName: 'steam-urunler-mayis.xlsx', uploader: 'admin@dp', uploaderRole: 'admin', sellerName: 'GameVault TR', totalRows: 48, successCount: 47, errorCount: 1, date: '25.05.2025', time: '09:14', status: 'partial' },
  { id: 'UL-080', fileName: 'valorant-kodlar.xlsx', uploader: 'elif@gamevault', uploaderRole: 'seller', sellerName: 'GameVault TR', totalRows: 200, successCount: 200, errorCount: 0, date: '24.05.2025', time: '16:42', status: 'completed' },
  { id: 'UL-079', fileName: 'xbox-abonelik.xlsx', uploader: 'admin@dp', uploaderRole: 'admin', sellerName: 'DigitalHub', totalRows: 30, successCount: 30, errorCount: 0, date: '23.05.2025', time: '11:05', status: 'completed' },
  { id: 'UL-078', fileName: 'minecraft-hesaplar.xlsx', uploader: 'burak@code', uploaderRole: 'seller', sellerName: 'CodeMarket', totalRows: 15, successCount: 0, errorCount: 15, date: '22.05.2025', time: '14:30', status: 'failed' },
  { id: 'UL-077', fileName: 'dijital-lisanslar.xlsx', uploader: 'admin@dp', uploaderRole: 'admin', sellerName: 'DigitalHub', totalRows: 120, successCount: 118, errorCount: 2, date: '21.05.2025', time: '08:55', status: 'partial' },
  { id: 'UL-076', fileName: 'spotify-nisan.xlsx', uploader: 'fatma@hub', uploaderRole: 'seller', sellerName: 'DigitalHub', totalRows: 80, successCount: 80, errorCount: 0, date: '19.05.2025', time: '13:20', status: 'completed' },
];

const STATUS_MAP: Record<UploadRecord['status'], { label: string; cls: string; icon: React.ReactNode }> = {
  completed: { label: 'Tamamlandı', cls: 'status-badge status-green',  icon: <CheckCircle size={11} /> },
  partial:   { label: 'Kısmi',      cls: 'status-badge status-yellow', icon: <Clock size={11} /> },
  failed:    { label: 'Başarısız',  cls: 'status-badge status-red',    icon: <XCircle size={11} /> },
};

interface Props {
  isAdmin?: boolean;
}

export default function UploadHistorySection({ isAdmin = false }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | UploadRecord['status']>('all');

  const records = isAdmin ? MOCK_HISTORY : MOCK_HISTORY.filter(r => r.uploaderRole === 'seller');
  const filtered = filter === 'all' ? records : records.filter(r => r.status === filter);

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2 className="admin-section-title">
          <History size={20} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle', color: 'hsl(var(--accent))' }} />
          {isAdmin ? 'Toplu Yükleme Geçmişi' : 'Yükleme Geçmişim'}
        </h2>
        <div className="admin-section-actions">
          {(['all', 'completed', 'partial', 'failed'] as const).map(f => (
            <button
              key={f}
              className={filter === f ? 'admin-btn-primary' : 'admin-btn-outline'}
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'Tümü' : STATUS_MAP[f]?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.85rem', marginBottom: '1.25rem' }}>
        {[
          { label: 'Toplam Yükleme', value: records.length, color: '#6366f1' },
          { label: 'Başarılı', value: records.filter(r => r.status === 'completed').length, color: 'hsl(151 72% 42%)' },
          { label: 'Kısmi', value: records.filter(r => r.status === 'partial').length, color: '#f59e0b' },
          { label: 'Başarısız', value: records.filter(r => r.status === 'failed').length, color: '#ef4444' },
        ].map(s => (
          <div key={s.label} className="admin-card" style={{ padding: '0.85rem 1rem', borderLeft: `3px solid ${s.color}` }}>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.73rem', color: 'hsl(var(--muted-foreground))', marginTop: '0.15rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: 28 }}></th>
              <th>Dosya Adı</th>
              {isAdmin && <th>Yükleyen</th>}
              {isAdmin && <th>Mağaza</th>}
              <th>Toplam</th>
              <th>Başarılı</th>
              <th>Hatalı</th>
              <th>Tarih</th>
              <th>Durum</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 10 : 8} style={{ textAlign: 'center', padding: '2rem', color: 'hsl(var(--muted-foreground))' }}>
                  Kayıt bulunamadı.
                </td>
              </tr>
            )}
            {filtered.map(r => {
              const st = STATUS_MAP[r.status];
              return (
                <>
                  <tr key={r.id}>
                    <td>
                      <button
                        className="admin-action-btn"
                        style={{ background: 'transparent', border: 'none' }}
                        onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                      >
                        {expanded === r.id ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ color: 'hsl(var(--accent))' }}>📊</span>
                        <span style={{ fontWeight: 500, fontSize: '0.82rem' }}>{r.fileName}</span>
                      </div>
                    </td>
                    {isAdmin && <td className="text-muted" style={{ fontSize: '0.8rem' }}>{r.uploader}</td>}
                    {isAdmin && <td style={{ fontSize: '0.8rem' }}>{r.sellerName ?? '—'}</td>}
                    <td className="mono">{r.totalRows}</td>
                    <td><span style={{ color: 'hsl(151 72% 42%)', fontWeight: 700, fontFamily: 'monospace' }}>{r.successCount}</span></td>
                    <td><span style={{ color: r.errorCount > 0 ? '#ef4444' : 'hsl(var(--muted-foreground))', fontWeight: r.errorCount > 0 ? 700 : 400, fontFamily: 'monospace' }}>{r.errorCount}</span></td>
                    <td className="text-muted" style={{ fontSize: '0.78rem', whiteSpace: 'nowrap' }}>{r.date} {r.time}</td>
                    <td>
                      <span className={st.cls} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        {st.icon}{st.label}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button className="admin-action-btn" title="Detay"><Eye size={13} /></button>
                        <button className="admin-action-btn" title="Raporu İndir"><Download size={13} /></button>
                      </div>
                    </td>
                  </tr>
                  {expanded === r.id && (
                    <tr key={`${r.id}-detail`} style={{ background: 'hsl(var(--muted) / 0.3)' }}>
                      <td></td>
                      <td colSpan={isAdmin ? 9 : 7}>
                        <div style={{ padding: '0.6rem 0', display: 'flex', gap: '2rem', fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>
                          <span><strong style={{ color: 'hsl(var(--foreground))' }}>Yükleme ID:</strong> {r.id}</span>
                          <span><strong style={{ color: 'hsl(var(--foreground))' }}>Başarı oranı:</strong> {r.totalRows > 0 ? Math.round((r.successCount / r.totalRows) * 100) : 0}%</span>
                          {r.uploaderRole === 'admin' && <span><strong style={{ color: 'hsl(var(--foreground))' }}>Yetki:</strong> Admin</span>}
                          {r.uploaderRole === 'seller' && <span><strong style={{ color: 'hsl(var(--foreground))' }}>Yetki:</strong> Satıcı</span>}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
