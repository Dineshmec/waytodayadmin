import { useState } from 'react';
import { Plus, Pencil } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import {
  initialContracts,
  formatINR,
  type ContractAccount,
} from '../data/mockData';

const emptyForm = {
  shipper: '',
  creditLimit: 100000,
  outstanding: 0,
  terms: 30 as 15 | 30,
  contact: '',
};

export default function Contracts() {
  const [accounts, setAccounts] = useState<ContractAccount[]>(initialContracts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ContractAccount | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [toast, setToast] = useState('');

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (a: ContractAccount) => {
    setEditing(a);
    setForm({
      shipper: a.shipper,
      creditLimit: a.creditLimit,
      outstanding: a.outstanding,
      terms: a.terms,
      contact: a.contact,
    });
    setModalOpen(true);
  };

  const save = () => {
    if (!form.shipper.trim()) return;
    const status: 'active' | 'blocked' =
      form.outstanding > form.creditLimit ? 'blocked' : 'active';

    if (editing) {
      setAccounts((prev) =>
        prev.map((a) =>
          a.id === editing.id
            ? {
                ...a,
                ...form,
                status,
              }
            : a,
        ),
      );
      setToast('Contract account updated');
    } else {
      const id = `CT-${String(accounts.length + 1).padStart(2, '0')}`;
      setAccounts((prev) => [
        ...prev,
        { id, ...form, status },
      ]);
      setToast('Contract account created');
    }
    setModalOpen(false);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Credit shipper accounts — block when outstanding exceeds limit</p>
        </div>
        <Button variant="primary" onClick={openCreate}>
          <Plus size={16} /> New account
        </Button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Shipper</th>
                <th>Credit limit</th>
                <th>Outstanding</th>
                <th>Utilisation</th>
                <th>Terms</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((a) => {
                const util = Math.round((a.outstanding / a.creditLimit) * 100);
                return (
                  <tr key={a.id}>
                    <td>{a.id}</td>
                    <td>
                      <strong>{a.shipper}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {a.contact}
                      </div>
                    </td>
                    <td>{formatINR(a.creditLimit)}</td>
                    <td>{formatINR(a.outstanding)}</td>
                    <td>
                      <div
                        style={{
                          height: 6,
                          background: 'var(--brand-gray-border)',
                          borderRadius: 4,
                          width: 80,
                          overflow: 'hidden',
                          display: 'inline-block',
                          verticalAlign: 'middle',
                          marginRight: 8,
                        }}
                      >
                        <div
                          style={{
                            height: '100%',
                            width: `${Math.min(util, 100)}%`,
                            background:
                              util > 100
                                ? 'var(--danger)'
                                : util > 80
                                  ? 'var(--brand-orange)'
                                  : 'var(--success)',
                          }}
                        />
                      </div>
                      {util}%
                    </td>
                    <td>{a.terms} days</td>
                    <td>
                      <Badge status={a.status} />
                    </td>
                    <td>
                      <Button variant="secondary" size="sm" onClick={() => openEdit(a)}>
                        <Pencil size={14} /> Edit
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        title={editing ? 'Edit contract account' : 'Create contract account'}
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={save} disabled={!form.shipper.trim()}>
              Save
            </Button>
          </>
        }
      >
        <div className="form-group">
          <label>Shipper name</label>
          <input
            className="form-control"
            value={form.shipper}
            onChange={(e) => setForm({ ...form, shipper: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Contact email</label>
          <input
            className="form-control"
            type="email"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Credit limit (₹)</label>
          <input
            className="form-control"
            type="number"
            value={form.creditLimit}
            onChange={(e) => setForm({ ...form, creditLimit: Number(e.target.value) })}
          />
        </div>
        <div className="form-group">
          <label>Outstanding (₹)</label>
          <input
            className="form-control"
            type="number"
            value={form.outstanding}
            onChange={(e) => setForm({ ...form, outstanding: Number(e.target.value) })}
          />
        </div>
        <div className="form-group">
          <label>Payment terms</label>
          <select
            className="form-control"
            value={form.terms}
            onChange={(e) =>
              setForm({ ...form, terms: Number(e.target.value) as 15 | 30 })
            }
          >
            <option value={15}>15 days</option>
            <option value={30}>30 days</option>
          </select>
        </div>
        {form.outstanding > form.creditLimit && (
          <p style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>
            Outstanding exceeds limit — account will be blocked.
          </p>
        )}
      </Modal>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
