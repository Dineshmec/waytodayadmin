import { useState } from 'react';
import { Sparkles, Hand } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { initialLoads, type Load } from '../data/mockData';

export default function Matching() {
  const [loads, setLoads] = useState<Load[]>(initialLoads);
  const [selected, setSelected] = useState<string | null>(
    initialLoads.find((l) => l.status === 'open')?.id ?? initialLoads[0]?.id ?? null,
  );
  const [toast, setToast] = useState('');

  const current = loads.find((l) => l.id === selected);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const assignTruck = (loadId: string, plate: string, mode: 'manual' | 'ai') => {
    setLoads((prev) =>
      prev.map((l) =>
        l.id === loadId
          ? { ...l, status: mode === 'ai' ? 'confirmed' : 'matched' }
          : l,
      ),
    );
    showToast(
      mode === 'ai'
        ? `AI match confirmed: ${plate} assigned to ${loadId}`
        : `Manual assign: ${plate} matched to ${loadId}`,
    );
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Open loads with AI-suggested trucks — assign manually or confirm AI match</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h3>Open loads</h3>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Load</th>
                  <th>Lane</th>
                  <th>Type</th>
                  <th>AI</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loads.map((l) => (
                  <tr
                    key={l.id}
                    onClick={() => setSelected(l.id)}
                    style={{
                      cursor: 'pointer',
                      background:
                        selected === l.id ? 'rgba(245, 130, 32, 0.06)' : undefined,
                    }}
                  >
                    <td>
                      <strong>{l.id}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {l.shipper} · {l.weight}
                      </div>
                    </td>
                    <td>
                      {l.origin} → {l.destination}
                    </td>
                    <td>{l.type}</td>
                    <td>{l.aiScore ? `${l.aiScore}%` : '—'}</td>
                    <td>
                      <Badge status={l.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>
              Suggested trucks
              {current ? ` — ${current.id}` : ''}
            </h3>
          </div>
          <div className="card-body">
            {!current && <div className="empty-state">Select a load</div>}
            {current && current.status !== 'open' && (
              <div
                style={{
                  padding: 12,
                  background: '#e6f7ef',
                  borderRadius: 8,
                  marginBottom: 14,
                  fontSize: '0.875rem',
                }}
              >
                This load is already <strong>{current.status}</strong>.
              </div>
            )}
            {current?.suggestedTrucks.map((t) => (
              <div
                key={t.id}
                style={{
                  border: '1px solid var(--brand-gray-border)',
                  borderRadius: 10,
                  padding: 14,
                  marginBottom: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div>
                    <strong>{t.plate}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {t.transporter} · {t.capacity} · {t.distance} away · ★ {t.rating}
                    </div>
                  </div>
                  <span
                    style={{
                      fontWeight: 700,
                      color: 'var(--brand-orange)',
                      fontSize: '1.1rem',
                    }}
                  >
                    {t.matchScore}%
                  </span>
                </div>
                {current.status === 'open' && (
                  <div className="actions-cell">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => assignTruck(current.id, t.plate, 'manual')}
                    >
                      <Hand size={14} /> Manual assign
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => assignTruck(current.id, t.plate, 'ai')}
                    >
                      <Sparkles size={14} /> Confirm AI match
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
