type Status = 'active' | 'suspended' | 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled' | 'open' | 'resolved' | 'answered';

const CONFIG: Record<Status, { label: string; cls: string }> = {
  active:    { label: 'Aktif',       cls: 'status-green' },
  suspended: { label: 'Askıda',      cls: 'status-red' },
  pending:   { label: 'Beklemede',   cls: 'status-yellow' },
  approved:  { label: 'Onaylı',      cls: 'status-green' },
  rejected:  { label: 'Reddedildi', cls: 'status-red' },
  completed: { label: 'Tamamlandı', cls: 'status-green' },
  cancelled: { label: 'İptal',       cls: 'status-red' },
  open:      { label: 'Açık',        cls: 'status-blue' },
  resolved:  { label: 'Çözüldü',    cls: 'status-green' },
  answered:  { label: 'Yanıtlandı', cls: 'status-blue' },
};

export default function StatusBadge({ status }: { status: Status }) {
  const { label, cls } = CONFIG[status] ?? { label: status, cls: 'status-yellow' };
  return <span className={`status-badge ${cls}`}>{label}</span>;
}
