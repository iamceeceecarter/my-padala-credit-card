import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

import LoginPage         from './features/auth/LoginPage';
import RegisterPage      from './features/auth/RegisterPage';
import DashboardPage     from './features/dashboard/DashboardPage';
import CardsPage         from './features/cards/CardsPage';
import CardDetailPage    from './features/cards/CardDetailPage';
import TransactionsPage  from './features/transactions/TransactionsPage';
import PaymentsPage      from './features/payments/PaymentsPage';
import CompliancePage    from './features/compliance/CompliancePage';
import Layout            from './components/shared/Layout';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = useAuthStore(s => s.token);
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login"      element={<LoginPage />} />
        <Route path="/register"   element={<RegisterPage />} />
        <Route path="/" element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }>
          <Route index                       element={<DashboardPage />} />
          <Route path="cards"                element={<CardsPage />} />
          <Route path="cards/:id"            element={<CardDetailPage />} />
          <Route path="cards/:id/transactions" element={<TransactionsPage />} />
          <Route path="payments"             element={<PaymentsPage />} />
          <Route path="compliance"           element={<CompliancePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
