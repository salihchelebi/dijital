type Level = 'low' | 'medium' | 'high' | 'critical';

const LABELS: Record<Level, string> = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
  critical: 'Kritik',
};

export default function RiskBadge({ level }: { level: Level }) {
  return (
    <span className={`risk-badge risk-${level}`}>{LABELS[level]}</span>
  );
}
