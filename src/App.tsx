import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Kyc from './pages/Kyc';
import Matching from './pages/Matching';
import Shipments from './pages/Shipments';
import Pricing from './pages/Pricing';
import Bidding from './pages/Bidding';
import Contracts from './pages/Contracts';
import Disputes from './pages/Disputes';
import Reports from './pages/Reports';
import Users from './pages/Users';
import Branches from './pages/Branches';
import Replacements from './pages/Replacements';
import type { ReactNode } from 'react';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="kyc" element={<Kyc />} />
            <Route path="matching" element={<Matching />} />
            <Route path="shipments" element={<Shipments />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="bidding" element={<Bidding />} />
            <Route path="contracts" element={<Contracts />} />
            <Route path="disputes" element={<Disputes />} />
            <Route path="reports" element={<Reports />} />
            <Route path="users" element={<Users />} />
            <Route path="branches" element={<Branches />} />
            <Route path="replacements" element={<Replacements />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
