import { useState } from 'react';
import { Download, Clock } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { Button } from '../components/Button';
import { reportData, formatINR } from '../data/mockData';

export default function Reports() {
  const [toast, setToast] = useState('');
  const maxCount = Math.max(...reportData.bookingsByType.map((b) => b.count));

  const exportCsv = () => {
    const rows = [
      ['Route', 'Bookings', 'Avg Rate'],
      ...reportData.routeHeat.map((r) => [
        r.route,
        String(r.bookings),
        String(r.avgRate),
      ]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'way2day-route-heat.csv';
    a.click();
    URL.revokeObjectURL(url);
    setToast('CSV exported');
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Bookings mix, revenue and corridor performance (MTD mock)</p>
        </div>
        <Button variant="primary" onClick={exportCsv}>
          <Download size={16} /> Export CSV
        </Button>
      </div>

      <div className="stats-grid">
        <StatCard label="Total revenue MTD" value={formatINR(reportData.totalRevenue)} />
        <StatCard
          label="Total bookings"
          value={reportData.bookingsByType.reduce((s, b) => s + b.count, 0)}
        />
        <StatCard
          label="On-time %"
          value={`${reportData.onTimePercent}%`}
          icon={<Clock size={18} />}
        />
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <h3>Bookings by type</h3>
          </div>
          <div className="card-body">
            <div className="bar-chart">
              {reportData.bookingsByType.map((b) => (
                <div key={b.type} className="bar-col">
                  <div
                    className="bar-fill"
                    style={{ height: `${(b.count / maxCount) * 100}%` }}
                    title={`${b.count} · ${formatINR(b.revenue)}`}
                  />
                  <span className="bar-label">{b.type}</span>
                </div>
              ))}
            </div>
            <div className="table-wrap" style={{ marginTop: 16 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Count</th>
                    <th>Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.bookingsByType.map((b) => (
                    <tr key={b.type}>
                      <td>{b.type}</td>
                      <td>{b.count}</td>
                      <td>{formatINR(b.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Route heat summary</h3>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Bookings</th>
                  <th>Avg rate</th>
                </tr>
              </thead>
              <tbody>
                {reportData.routeHeat.map((r) => (
                  <tr key={r.route}>
                    <td>
                      <strong>{r.route}</strong>
                    </td>
                    <td>{r.bookings}</td>
                    <td>{formatINR(r.avgRate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {toast && <div className="toast success">{toast}</div>}
    </div>
  );
}
