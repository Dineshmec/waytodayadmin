import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldCheck,
  GitMerge,
  Truck,
  IndianRupee,
  Gavel,
  FileText,
  AlertTriangle,
  BarChart3,
  Users,
  Building2,
  RefreshCw,
} from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/kyc', label: 'KYC Queue', icon: ShieldCheck },
  { to: '/matching', label: 'Matching', icon: GitMerge },
  { to: '/shipments', label: 'Shipments', icon: Truck },
  { to: '/pricing', label: 'Pricing', icon: IndianRupee },
  { to: '/bidding', label: 'Bidding', icon: Gavel },
  { to: '/contracts', label: 'Contracts', icon: FileText },
  { to: '/disputes', label: 'Disputes', icon: AlertTriangle },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/branches', label: 'Branches', icon: Building2 },
  { to: '/replacements', label: 'Replacements', icon: RefreshCw },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="/logo.png" alt="Way2Day" />
        <div>
          <span>Way2Day</span>
          <small>Admin Panel</small>
        </div>
      </div>
      <nav className="sidebar-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
