import { useState } from 'react';
import { Truck } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { initialReplacements, type Replacement } from '../data/mockData';

export default function Replacements() {
  const [items, setItems] = useState<Replacement[]>(initialReplacements);
  const [assignTarget, setAssignTarget] = useState<Replacement | null>(null);
  const [plate, setPlate] = useState('');
  const [toast, setToast] = useState('');

  const assign = () => {
    if (!assignTarget || !plate.trim()) return;
    setItems((prev) =>
      prev.map((r) =>
        r.id === assignTarget.id
          ? { ...r, status: 'assigned', replacementTruck: plate.trim().toUpperCase() }
          : r,
      ),
    );
    setToast(`Replacement ${plate.toUpperCase()} assigned for ${assignTarget.originalTruck}`);
    setAssignTarget(null);
    setPlate('');
    setTimeout(() => setToast(''), 2500);
  };

  const complete = (id: string) => {
    setItems((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'completed' } : r)),
    );
    setToast(`Replacement ${id} marked completed`);
    setTimeout(() => setToast(''), 2500);
  };

  const cancel = (id: string) => {
    setItems((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'cancelled' } : r)),
    );
    setToast(`Replacement ${id} cancelled`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Breakdown replacement truck workflow</p>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Original truck</th>
                <th>Shipment</th>
                <th>Location</th>
                <th>Reason</th>
                <th>Replacement</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.id}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {r.requestedAt}
                    </div>
                  </td>
                  <td>{r.originalTruck}</td>
                  <td>{r.shipmentId}</td>
                  <td>{r.location}</td>
                  <td style={{ maxWidth: 200, fontSize: '0.8rem' }}>{r.reason}</td>
                  <td>{r.replacementTruck ?? '—'}</td>
                  <td>
                    <Badge status={r.status} />
                  </td>
                  <td>
                    <div className="actions-cell">
                      {r.status === 'requested' && (
                        <>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => {
                              setAssignTarget(r);
                              setPlate('');
                            }}
                          >
                            <Truck size={14} /> Assign truck
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => cancel(r.id)}>
                            Cancel
                          </Button>
                        </>
                      )}
                      {r.status === 'assigned' && (
                        <Button variant="success" size="sm" onClick={() => complete(r.id)}>
                          Mark completed
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!assignTarget}
        title={`Assign replacement — ${assignTarget?.originalTruck ?? ''}`}
        onClose={() => setAssignTarget(null)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setAssignTarget(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={assign} disabled={!plate.trim()}>
              Confirm assign
            </Button>
          </>
        }
      >
        <p style={{ fontSize: '0.875rem', marginBottom: 12, color: 'var(--text-muted)' }}>
          Breakdown at {assignTarget?.location}. Enter a available truck plate.
        </p>
        <div className="form-group">
          <label>Replacement truck plate</label>
          <input
            className="form-control"
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            placeholder="TN-09-XY-1234"
          />
        </div>
      </Modal>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
