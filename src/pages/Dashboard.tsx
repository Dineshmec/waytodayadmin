import {
  Package,
  Truck,
  ShieldAlert,
  IndianRupee,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { StatCard } from '../components/StatCard';
import {
  dashboardKpis,
  weeklyBookings,
  recentActivity,
  formatINR,
} from '../data/mockData';

export default function Dashboard() {
  const maxBar = Math.max(...weeklyBookings.map((b) => b.value));

  return (
    <div>
      <div className="page-header">
        <div>
          <p>Tamil Nadu logistics operations overview — today</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Bookings today"
          value={dashboardKpis.bookingsToday}
          icon={<Package size={18} />}
        />
        <StatCard
          label="Active trips"
          value={dashboardKpis.activeTrips}
          icon={<Truck size={18} />}
        />
        <StatCard
          label="Pending KYC"
          value={dashboardKpis.pendingKyc}
          icon={<ShieldAlert size={18} />}
        />
        <StatCard
          label="Revenue MTD"
          value={formatINR(dashboardKpis.revenueMtd)}
          icon={<IndianRupee size={18} />}
        />
        <StatCard
          label="On-time %"
          value={`${dashboardKpis.onTimePercent}%`}
          icon={<Clock size={18} />}
        />
        <StatCard
          label="Open disputes"
          value={dashboardKpis.openDisputes}
          icon={<AlertTriangle size={18} />}
        />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h3>Bookings this week</h3>
          </div>
          <div className="card-body">
            <div className="bar-chart">
              {weeklyBookings.map((b) => (
                <div key={b.day} className="bar-col">
                  <div
                    className="bar-fill"
                    style={{ height: `${(b.value / maxBar) * 100}%` }}
                    title={`${b.value} bookings`}
                  />
                  <span className="bar-label">{b.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Recent activity</h3>
          </div>
          <div className="card-body">
            {recentActivity.map((item) => (
              <div key={item.id} className="activity-item">
                <div className="activity-dot" />
                <div>
                  <p>{item.text}</p>
                  <time>{item.time}</time>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
