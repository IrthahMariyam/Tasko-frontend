import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import { type ReactNode, useEffect, useState } from "react";
import Dashboard from "../features/dashboard/components/DashboardPage";
import LandingPage from "../features/landing/components/LandingPage";
import {
  AcceptInvitePage,
  ForgotPasswordPage,
  LoginPage,
  ResetPasswordPage,
  UserAuth,
  VerifyForgotOtpPage,
} from "../features/auth";
import { authService } from "../shared/api/auth.service";

function DashboardRoute() {
  const user = UserAuth((state) => state.user);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setChecking(false);
      return;
    }

    const verifySession = async () => {
      try {
        const response = await authService.getMe();
        const apiUser = response.data?.user ?? response.user;

        if (!apiUser) {
          throw new Error("Unauthorized");
        }

        UserAuth.getState().login(apiUser, UserAuth.getState().token ?? "");
      } catch (error) {
        UserAuth.getState().logout();
        navigate("/login", { replace: true });
      } finally {
        setChecking(false);
      }
    };

    void verifySession();
  }, [navigate, user]);

  if (!user && !checking) {
    return <Navigate replace to="/login" />;
  }

  if (checking) {
    return null;
  }

  return (
    <Dashboard
      userName={user?.name ?? ""}
      userRole={user?.role ?? "Employee"}
    />
  );
}

function PublicRoute({ children }: { children: ReactNode }) {
  const user = UserAuth((state) => state.user);
  return user ? <Navigate replace to="/dashboard" /> : children;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingPage />} path="/" />
        <Route element={<PublicRoute><LoginPage /></PublicRoute>} path="/login" />
        <Route element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} path="/forgot-password" />
        <Route element={<VerifyForgotOtpPage />} path="/verify-forgot-otp" />
        <Route element={<ResetPasswordPage />} path="/reset-password" />
        <Route element={<AcceptInvitePage />} path="/member/accept" />
        <Route element={<DashboardRoute />} path="/dashboard" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  );
}
