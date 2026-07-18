import { useState } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../components/Button';
import { initialBiddingRules, type BiddingRules } from '../data/mockData';

export default function Bidding() {
  const [rules, setRules] = useState<BiddingRules>(initialBiddingRules);
  const [toast, setToast] = useState('');

  const save = () => {
    setToast('Bidding marketplace rules updated');
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Control bid windows, increments, and auto-award behaviour</p>
        </div>
        <Button variant="primary" onClick={save}>
          <Save size={16} /> Save rules
        </Button>
      </div>

      <div className="grid-2-equal">
        <div className="card">
          <div className="card-header">
            <h3>Marketplace rules</h3>
          </div>
          <div className="card-body">
            <div className="form-group">
              <label>Bid window (hours)</label>
              <input
                className="form-control"
                type="number"
                min={1}
                max={48}
                value={rules.bidWindowHours}
                onChange={(e) =>
                  setRules({ ...rules, bidWindowHours: Number(e.target.value) })
                }
              />
            </div>
            <div className="form-group">
              <label>Minimum bid increment (₹)</label>
              <input
                className="form-control"
                type="number"
                min={100}
                step={100}
                value={rules.minIncrement}
                onChange={(e) =>
                  setRules({ ...rules, minIncrement: Number(e.target.value) })
                }
              />
            </div>
            <div className="form-group">
              <label>Max bids per truck</label>
              <input
                className="form-control"
                type="number"
                min={1}
                max={10}
                value={rules.maxBidsPerTruck}
                onChange={(e) =>
                  setRules({ ...rules, maxBidsPerTruck: Number(e.target.value) })
                }
              />
            </div>
            <div
              className="form-group"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <label style={{ marginBottom: 2 }}>Auto-award lowest eligible bid</label>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  When window closes, award to best compliant bid
                </div>
              </div>
              <button
                type="button"
                className={`toggle${rules.autoAward ? ' on' : ''}`}
                onClick={() => setRules({ ...rules, autoAward: !rules.autoAward })}
                aria-label="Toggle auto-award"
              />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Rule summary</h3>
          </div>
          <div className="card-body" style={{ fontSize: '0.9rem', lineHeight: 1.8 }}>
            <p>
              Transporters may bid for up to <strong>{rules.bidWindowHours} hours</strong>{' '}
              after a load is posted.
            </p>
            <p>
              Each new bid must improve by at least{' '}
              <strong>₹{rules.minIncrement.toLocaleString('en-IN')}</strong>.
            </p>
            <p>
              A truck may place at most <strong>{rules.maxBidsPerTruck}</strong> bids per
              load.
            </p>
            <p>
              Auto-award is{' '}
              <strong style={{ color: rules.autoAward ? 'var(--success)' : 'var(--danger)' }}>
                {rules.autoAward ? 'ON' : 'OFF'}
              </strong>
              .
            </p>
          </div>
        </div>
      </div>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
