import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

const TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/kyc': 'KYC Verification',
  '/matching': 'Load–Truck Matching',
  '/shipments': 'Live Shipments',
  '/pricing': 'AI Dynamic Pricing',
  '/bidding': 'Bidding Marketplace',
  '/contracts': 'Contract Accounts',
  '/disputes': 'Dispute Console',
  '/reports': 'Reports & Analytics',
  '/users': 'Role Management',
  '/branches': 'Branch Network',
  '/replacements': 'Replacement Trucks',
};

export function Layout() {
  const { pathname } = useLocation();
  const title = TITLES[pathname] ?? 'Way2Day Admin';

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <TopBar title={title} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
