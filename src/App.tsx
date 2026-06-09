import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login/login";
import OtpPage from "./pages/Register/otpPage";
import RegisterPage from "./pages/Register/registerPage";
import ForgotPasswordPage from "./pages/Auth/ForgotPasswordPage";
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
        <Route element={<RegisterPage />} path="/register" />
        <Route element={<OtpPage />} path="/verify-otp" />
        <Route element={<ForgotPasswordPage />} path="/forgot-password" />
        <Route element={<ResetPasswordPage />} path="/reset-password" />
        <Route element={<AcceptInvitePage />} path="/member/accept" />
        <Route element={<DashboardRoute />} path="/dashboard" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  );
}
