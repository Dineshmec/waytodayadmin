import { useState } from 'react';
import { Badge } from '../components/Badge';
import { initialShipments, type Shipment, type ShipmentStatus } from '../data/mockData';

type Filter = ShipmentStatus | 'all';

export default function Shipments() {
  const [shipments] = useState<Shipment[]>(initialShipments);
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<string | null>(shipments[0]?.id ?? null);

  const filtered =
    filter === 'all' ? shipments : shipments.filter((s) => s.status === filter);

  const active = shipments.find((s) => s.id === selected);

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Track live moves across Tamil Nadu corridors</p>
        </div>
      </div>

      <div className="filters">
        {(
          ['all', 'pending', 'assigned', 'in-transit', 'delivered', 'cancelled'] as Filter[]
        ).map((f) => (
          <button
            key={f}
            type="button"
            className={`filter-chip${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Shipment</th>
                  <th>Lane</th>
                  <th>Type</th>
                  <th>ETA</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => setSelected(s.id)}
                    style={{
                      cursor: 'pointer',
                      background:
                        selected === s.id ? 'rgba(245, 130, 32, 0.06)' : undefined,
                    }}
                  >
                    <td>
                      <strong>{s.bookingRef}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {s.shipper}
                      </div>
                    </td>
                    <td>
                      {s.origin} → {s.destination}
                    </td>
                    <td>{s.type}</td>
                    <td>{s.eta}</td>
                    <td>
                      <Badge status={s.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Live map</h3>
            {active && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {active.bookingRef} · {active.driver}
              </span>
            )}
          </div>
          <div className="card-body">
            <div className="mock-map">
              <div
                className="map-road"
                style={{ top: '30%', left: '10%', width: '70%', height: 6, transform: 'rotate(8deg)' }}
              />
              <div
                className="map-road"
                style={{ top: '55%', left: '20%', width: '55%', height: 5, transform: 'rotate(-12deg)' }}
              />
              <div
                className="map-road"
                style={{ top: '20%', left: '50%', width: 6, height: '60%' }}
              />
              {shipments
                .filter((s) => s.status === 'in-transit' || s.status === 'assigned')
                .map((s) => (
                  <div
                    key={s.id}
                    className="map-pin"
                    style={{ top: `${s.lat}%`, left: `${s.lng}%` }}
                    onClick={() => setSelected(s.id)}
                    title={s.bookingRef}
                  >
                    {selected === s.id && (
                      <div className="map-pin-label">{s.bookingRef}</div>
                    )}
                    <div
                      className="map-pin-dot"
                      style={{
                        background:
                          selected === s.id ? 'var(--brand-orange)' : 'var(--brand-charcoal)',
                      }}
                    />
                  </div>
                ))}
            </div>
            {active && (
              <div style={{ marginTop: 14, fontSize: '0.875rem' }}>
                <strong>{active.transporter}</strong> · {active.origin} → {active.destination}
                <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>
                  Driver: {active.driver} · ETA: {active.eta}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
