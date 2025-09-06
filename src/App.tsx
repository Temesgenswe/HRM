import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import FontProvider from "./components/common/FontProvider";
import LoginPage from "./pages/auth/LoginPage";
import DashboardLayout from "./components/layout/DashboardLayout";
import HomePage from "./pages/dashboard/HomePage";
import UsersPage from "./pages/dashboard/UsersPage";
import SettingsPage from "./pages/dashboard/SettingsPage";

import SettingsIndexPage from "./pages/dashboard/SettingsIndexPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import DecisionMangagerTransaction from "./pages/dashboard/transactions/DecisionMangagerTransaction";

const AppRoutes = () => {
  const { token } = useAuth();

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#fff",
            color: "#333",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            borderRadius: "8px",
            padding: "16px 24px",
            fontSize: "14px",
            fontWeight: 500,
          },
          success: {
            iconTheme: {
              primary: "#10B981",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#fff",
            },
          },
        }}
      />
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={token ? <Navigate to="/dashboard" replace /> : <LoginPage />}
        />

        {/* Protected Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomePage />} />
          <Route
            path="all-transactions"
            element={<DecisionMangagerTransaction />}
          />
          <Route
            path="successful-transactions"
            element={<DecisionMangagerTransaction />}
          />
          <Route
            path="pending-transactions"
            element={<DecisionMangagerTransaction />}
          />
          <Route
            path="rejected-transactions"
            element={<DecisionMangagerTransaction />}
          />
          <Route
            path="to-boa-customer"
            element={<DecisionMangagerTransaction />}
          />
          <Route
            path="to-other-bank"
            element={<DecisionMangagerTransaction />}
          />
          <Route
            path="decision-manager-transactions"
            element={<DecisionMangagerTransaction />}
          />

          <Route path="users" element={<UsersPage />} />

          <Route path="settings" element={<SettingsIndexPage />} />
          <Route path="settings/change-password" element={<SettingsPage />} />
        </Route>

        {/* Catch all - redirect to dashboard or login */}
        <Route
          path="*"
          element={<Navigate to={token ? "/dashboard" : "/"} replace />}
        />
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <FontProvider>
          <AppRoutes />
        </FontProvider>
      </Router>
    </AuthProvider>
  );
}

export default App;
