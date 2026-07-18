interface BadgeProps {
  status: string;
  label?: string;
}

const STATUS_MAP: Record<string, string> = {
  pending: 'badge-pending',
  approved: 'badge-approved',
  rejected: 'badge-rejected',
  active: 'badge-active',
  blocked: 'badge-blocked',
  inactive: 'badge-warning',
  open: 'badge-pending',
  resolved: 'badge-resolved',
  escalated: 'badge-escalated',
  'in-transit': 'badge-in-transit',
  assigned: 'badge-assigned',
  delivered: 'badge-delivered',
  cancelled: 'badge-cancelled',
  matched: 'badge-info',
  confirmed: 'badge-approved',
  requested: 'badge-pending',
  completed: 'badge-approved',
};

export function Badge({ status, label }: BadgeProps) {
  const cls = STATUS_MAP[status] || 'badge-info';
  return <span className={`badge ${cls}`}>{label ?? status}</span>;
}
