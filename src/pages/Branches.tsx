import { useState } from 'react';
import { Plus, Pencil } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { initialBranches, type Branch } from '../data/mockData';

const emptyForm = {
  name: '',
  zone: '',
  city: 'Chennai',
  manager: '',
  phone: '',
  address: '',
  status: 'active' as 'active' | 'inactive',
};

const CITIES = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'];

export default function Branches() {
  const [branches, setBranches] = useState<Branch[]>(initialBranches);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Branch | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [toast, setToast] = useState('');

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpen(true);
  };

  const openEdit = (b: Branch) => {
    setEditing(b);
    setForm({
      name: b.name,
      zone: b.zone,
      city: b.city,
      manager: b.manager,
      phone: b.phone,
      address: b.address,
      status: b.status,
    });
    setOpen(true);
  };

  const save = () => {
    if (!form.name.trim()) return;
    if (editing) {
      setBranches((prev) =>
        prev.map((b) => (b.id === editing.id ? { ...b, ...form } : b)),
      );
      setToast('Branch updated');
    } else {
      const id = `BR-${form.city.slice(0, 3).toUpperCase()}-${branches.length + 1}`;
      setBranches((prev) => [...prev, { id, ...form }]);
      setToast('Branch created');
    }
    setOpen(false);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Tamil Nadu zones — Chennai, Coimbatore, Madurai, Trichy</p>
        </div>
        <Button variant="primary" onClick={openCreate}>
          <Plus size={16} /> Add branch
        </Button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Branch</th>
                <th>Zone</th>
                <th>City</th>
                <th>Manager</th>
                <th>Phone</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {branches.map((b) => (
                <tr key={b.id}>
                  <td>
                    <strong>{b.name}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {b.address}
                    </div>
                  </td>
                  <td>{b.zone}</td>
                  <td>{b.city}</td>
                  <td>{b.manager}</td>
                  <td>{b.phone}</td>
                  <td>
                    <Badge status={b.status} />
                  </td>
                  <td>
                    <Button variant="secondary" size="sm" onClick={() => openEdit(b)}>
                      <Pencil size={14} /> Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={open}
        title={editing ? 'Edit branch' : 'Add branch'}
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={save} disabled={!form.name.trim()}>
              Save
            </Button>
          </>
        }
      >
        <div className="form-group">
          <label>Branch name</label>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Zone</label>
          <input
            className="form-control"
            value={form.zone}
            onChange={(e) => setForm({ ...form, zone: e.target.value })}
            placeholder="e.g. West TN"
          />
        </div>
        <div className="form-group">
          <label>City</label>
          <select
            className="form-control"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Manager</label>
          <input
            className="form-control"
            value={form.manager}
            onChange={(e) => setForm({ ...form, manager: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            className="form-control"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea
            className="form-control"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Status</label>
          <select
            className="form-control"
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as 'active' | 'inactive' })
            }
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </Modal>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
