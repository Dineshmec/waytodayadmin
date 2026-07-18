import { useState } from 'react';
import { FileText } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { initialKyc, type KycRecord, type KycStatus } from '../data/mockData';

type Filter = KycStatus | 'all';

export default function Kyc() {
  const [records, setRecords] = useState<KycRecord[]>(initialKyc);
  const [filter, setFilter] = useState<Filter>('pending');
  const [rejectTarget, setRejectTarget] = useState<KycRecord | null>(null);
  const [reason, setReason] = useState('');
  const [viewDocs, setViewDocs] = useState<KycRecord | null>(null);

  const filtered =
    filter === 'all' ? records : records.filter((r) => r.status === filter);

  const approve = (id: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'approved' as const } : r)),
    );
  };

  const confirmReject = () => {
    if (!rejectTarget || !reason.trim()) return;
    setRecords((prev) =>
      prev.map((r) =>
        r.id === rejectTarget.id
          ? { ...r, status: 'rejected' as const, rejectReason: reason.trim() }
          : r,
      ),
    );
    setRejectTarget(null);
    setReason('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Verify shipper & transporter documents before platform access</p>
        </div>
      </div>

      <div className="filters">
        {(['pending', 'approved', 'rejected', 'all'] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            className={`filter-chip${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            {f !== 'all' && (
              <span style={{ marginLeft: 6, opacity: 0.7 }}>
                ({records.filter((r) => r.status === f).length})
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>City</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">No records for this filter</div>
                  </td>
                </tr>
              )}
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>
                    <strong>{r.name}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {r.phone}
                    </div>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{r.type}</td>
                  <td>{r.city}</td>
                  <td>{r.submittedAt}</td>
                  <td>
                    <Badge status={r.status} />
                    {r.rejectReason && (
                      <div style={{ fontSize: '0.72rem', color: 'var(--danger)', marginTop: 4 }}>
                        {r.rejectReason}
                      </div>
                    )}
                  </td>
                  <td>
                    <div className="actions-cell">
                      <Button variant="secondary" size="sm" onClick={() => setViewDocs(r)}>
                        <FileText size={14} /> Docs
                      </Button>
                      {r.status === 'pending' && (
                        <>
                          <Button variant="success" size="sm" onClick={() => approve(r.id)}>
                            Approve
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => {
                              setRejectTarget(r);
                              setReason('');
                            }}
                          >
                            Reject
                          </Button>
                        </>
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
        open={!!rejectTarget}
        title={`Reject ${rejectTarget?.name ?? ''}`}
        onClose={() => setRejectTarget(null)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmReject} disabled={!reason.trim()}>
              Confirm reject
            </Button>
          </>
        }
      >
        <div className="form-group">
          <label>Rejection reason</label>
          <textarea
            className="form-control"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Insurance document expired"
          />
        </div>
      </Modal>

      <Modal
        open={!!viewDocs}
        title={`Documents — ${viewDocs?.name ?? ''}`}
        onClose={() => setViewDocs(null)}
        footer={
          <Button variant="secondary" onClick={() => setViewDocs(null)}>
            Close
          </Button>
        }
      >
        <p style={{ fontSize: '0.875rem', marginBottom: 12, color: 'var(--text-muted)' }}>
          Mock document previews (DL / RC / insurance as applicable)
        </p>
        <div className="doc-preview">
          {viewDocs?.docs.map((d) => (
            <div key={d} className="doc-chip">
              <FileText size={14} color="var(--brand-orange)" />
              {d}
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
