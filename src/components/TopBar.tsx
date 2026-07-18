import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';

interface TopBarProps {
  title: string;
}

export function TopBar({ title }: TopBarProps) {
  const { user, logout } = useAuth();
  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'AD';

  return (
    <header className="topbar">
      <h1>{title}</h1>
      <div className="topbar-actions">
        <div className="user-chip">
          <div className="user-avatar">{initials}</div>
          <div>
            <div style={{ fontWeight: 600 }}>{user?.name ?? 'Admin'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {user?.email}
            </div>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={logout}>
          <LogOut size={14} /> Logout
        </Button>
      </div>
    </header>
  );
}
