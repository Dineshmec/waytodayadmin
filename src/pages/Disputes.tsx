import { useState } from 'react';
import { CheckCircle, ArrowUpCircle } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import {
  initialDisputes,
  formatINR,
  type Dispute,
  type DisputeStatus,
  type DisputeType,
} from '../data/mockData';

type Filter = DisputeStatus | 'all';

export default function Disputes() {
  const [disputes, setDisputes] = useState<Dispute[]>(initialDisputes);
  const [filter, setFilter] = useState<Filter>('open');
  const [typeFilter, setTypeFilter] = useState<DisputeType | 'all'>('all');
  const [toast, setToast] = useState('');

  const filtered = disputes.filter((d) => {
    if (filter !== 'all' && d.status !== filter) return false;
    if (typeFilter !== 'all' && d.type !== typeFilter) return false;
    return true;
  });

  const resolve = (id: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'resolved' } : d)),
    );
    setToast(`Dispute ${id} resolved`);
    setTimeout(() => setToast(''), 2500);
  };

  const escalate = (id: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'escalated' } : d)),
    );
    setToast(`Dispute ${id} escalated`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Payment, delivery, POD and weight ticket disputes</p>
        </div>
      </div>

      <div className="filters">
        {(['open', 'escalated', 'resolved', 'all'] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            className={`filter-chip${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span style={{ width: 12 }} />
        {(['all', 'Payment', 'Delivery', 'POD', 'Weight'] as const).map((t) => (
          <button
            key={t}
            type="button"
            className={`filter-chip${typeFilter === t ? ' active' : ''}`}
            onClick={() => setTypeFilter(t)}
          >
            {t === 'all' ? 'All types' : t}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Booking</th>
                <th>Type</th>
                <th>Parties</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8}>
                    <div className="empty-state">No disputes match filters</div>
                  </td>
                </tr>
              )}
              {filtered.map((d) => (
                <tr key={d.id}>
                  <td>
                    <strong>{d.id}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {d.createdAt}
                    </div>
                  </td>
                  <td>{d.bookingRef}</td>
                  <td>
                    <Badge status="info" label={d.type} />
                  </td>
                  <td>
                    <div style={{ fontSize: '0.8rem' }}>
                      {d.raisedBy}
                      <div style={{ color: 'var(--text-muted)' }}>vs {d.against}</div>
                    </div>
                  </td>
                  <td>{d.amount ? formatINR(d.amount) : '—'}</td>
                  <td style={{ maxWidth: 220, fontSize: '0.8rem' }}>{d.description}</td>
                  <td>
                    <Badge status={d.status} />
                  </td>
                  <td>
                    {d.status !== 'resolved' && (
                      <div className="actions-cell">
                        <Button variant="success" size="sm" onClick={() => resolve(d.id)}>
                          <CheckCircle size={14} /> Resolve
                        </Button>
                        {d.status === 'open' && (
                          <Button variant="secondary" size="sm" onClick={() => escalate(d.id)}>
                            <ArrowUpCircle size={14} /> Escalate
                          </Button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
