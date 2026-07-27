import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../features/dashboard/components/DashboardPage";
import LandingPage from "../features/landing/components/LandingPage";
import { AcceptInvitePage, ForgotPasswordPage, LoginPage, ResetPasswordPage, UserAuth, VerifyForgotOtpPage } from "../features/auth";

function DashboardRoute() {
  const user = UserAuth((state) => state.user);

  if (!user) {
    return <Navigate replace to="/login" />;
  }

  return <Dashboard userName={user.name} userRole={user.role ?? "Employee"} />;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingPage />} path="/" />
        <Route element={<LoginPage />} path="/login" />
        <Route element={<ForgotPasswordPage />} path="/forgot-password" />
        <Route element={<VerifyForgotOtpPage />} path="/verify-forgot-otp" />
        <Route element={<ResetPasswordPage />} path="/reset-password" />
        <Route element={<AcceptInvitePage />} path="/member/accept" />
        <Route element={<DashboardRoute />} path="/dashboard" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  );
}
