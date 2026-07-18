import { initialUsers, rolePermissions, type UserRole } from '../data/mockData';

const ROLE_BADGE: Record<UserRole, string> = {
  'Super Admin': 'badge-assigned',
  Ops: 'badge-in-transit',
  Finance: 'badge-warning',
  Support: 'badge-pending',
};

export default function Users() {
  return (
    <div>
      <div className="page-header">
        <div>
          <p>Admin roles: Super Admin, Ops, Finance, Support</p>
        </div>
      </div>

      <div className="grid-2-equal" style={{ marginBottom: 20 }}>
        {(Object.keys(rolePermissions) as UserRole[]).map((role) => (
          <div key={role} className="card">
            <div className="card-header">
              <h3>{role}</h3>
              <span className={`badge ${ROLE_BADGE[role]}`}>{role}</span>
            </div>
            <div className="card-body">
              <ul style={{ paddingLeft: 18, fontSize: '0.875rem', lineHeight: 1.8 }}>
                {rolePermissions[role].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Team members</h3>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Permissions</th>
                <th>Last active</th>
              </tr>
            </thead>
            <tbody>
              {initialUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <strong>{u.name}</strong>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`badge ${ROLE_BADGE[u.role]}`}>{u.role}</span>
                  </td>
                  <td style={{ fontSize: '0.8rem', maxWidth: 280 }}>
                    {u.permissions.join(' · ')}
                  </td>
                  <td>{u.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
