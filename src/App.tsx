import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login/login";
import ForgotPasswordPage from "./pages/Auth/ForgotPasswordPage";
import VerifyForgotOtpPage from "./pages/Auth/VerifyForgotOtpPage";
import ResetPasswordPage from "./pages/Auth/ResetPasswordPage";
import AcceptInvitePage from "./pages/Auth/AcceptInvitePage";
import { UserAuth } from "./store/store";

function DashboardRoute() {
  const user = UserAuth((state) => state.user);

  if (!user) {
    return <Navigate replace to="/login" />;
  }

  return <Dashboard userName={user.name} userRole={user.role ?? "Employee"} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingPage />} path="/" />
        <Route element={<Login />} path="/login" />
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
