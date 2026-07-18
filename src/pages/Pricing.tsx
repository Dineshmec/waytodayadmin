import { useState } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../components/Button';
import { initialPricing, formatINR, type PriceRoute } from '../data/mockData';

export default function Pricing() {
  const [routes, setRoutes] = useState<PriceRoute[]>(initialPricing);
  const [toast, setToast] = useState('');

  const update = (id: string, field: keyof PriceRoute, value: number) => {
    setRoutes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    );
  };

  const save = () => {
    setToast('Pricing guardrails saved');
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Configure AI dynamic pricing — route min/max and demand multipliers</p>
        </div>
        <Button variant="primary" onClick={save}>
          <Save size={16} /> Save changes
        </Button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>Base rate</th>
                <th>Min (guardrail)</th>
                <th>Max (guardrail)</th>
                <th>Demand ×</th>
                <th>Effective</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => {
                const effective = Math.round(r.baseRate * r.demandMultiplier);
                return (
                  <tr key={r.id}>
                    <td>
                      <strong>
                        {r.origin} → {r.destination}
                      </strong>
                    </td>
                    <td>{formatINR(r.baseRate)}</td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        style={{ width: 110 }}
                        value={r.minRate}
                        onChange={(e) => update(r.id, 'minRate', Number(e.target.value))}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        style={{ width: 110 }}
                        value={r.maxRate}
                        onChange={(e) => update(r.id, 'maxRate', Number(e.target.value))}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        type="number"
                        step="0.05"
                        style={{ width: 90 }}
                        value={r.demandMultiplier}
                        onChange={(e) =>
                          update(r.id, 'demandMultiplier', Number(e.target.value))
                        }
                      />
                    </td>
                    <td>
                      <strong
                        style={{
                          color:
                            effective < r.minRate || effective > r.maxRate
                              ? 'var(--danger)'
                              : 'var(--success)',
                        }}
                      >
                        {formatINR(Math.min(r.maxRate, Math.max(r.minRate, effective)))}
                      </strong>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
