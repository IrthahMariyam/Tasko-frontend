import { useMemo, useState } from "react";
import { ArrowLeft, Lock, Mail } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthAlert } from "../../components/AuthAlert";
import { authService, getApiErrorMessage } from "../../services/authService";
import { TaskoBrand } from "../Dashboard/DashboardShell";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type LocationState = {
  email?: string;
};

export default function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const initialEmail = useMemo(() => (location.state as LocationState | null)?.email ?? "", [location.state]);
  const [email, setEmail] = useState(initialEmail);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    if (!email.trim() || !newPassword || !confirmPassword) return "Please fill in all fields";
    if (!emailPattern.test(email.trim())) return "Please enter a valid email address";
    if (newPassword.length < 6) return "Password must be at least 6 characters";
    if (newPassword !== confirmPassword) return "Passwords do not match";
    return "";
  };

  const handleSubmit = async () => {
    const validationError = validate();
    setError(validationError);
    if (validationError) return;

    setIsLoading(true);
    try {
      await authService.ResetPassword({
        email: email.trim().toLowerCase(),
        newPassword,
        confirmPassword,
      });
      navigate("/login", { state: { message: "Password reset successfully. Please login with your new password." } });
    } catch (caughtError) {
      setError(getApiErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4 font-sans">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg md:p-10">
        <div className="mb-8 flex justify-center">
          <TaskoBrand />
        </div>

        <div className="mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-gray-800">Reset password</h1>
          <p className="text-sm text-gray-500">Choose a new password for your Tasko account.</p>
        </div>

        {error ? (
          <AuthAlert>{error}</AuthAlert>
        ) : null}

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="reset-email">
              Email Address
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500" id="reset-email" onChange={(event) => setEmail(event.target.value)} placeholder="admin@tasko.com" type="email" value={email} />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="new-password">
              New Password
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500" id="new-password" onChange={(event) => setNewPassword(event.target.value)} placeholder="Enter new password" type="password" value={newPassword} />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="confirm-new-password">
              Confirm Password
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                id="confirm-new-password"
                onChange={(event) => setConfirmPassword(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") void handleSubmit();
                }}
                placeholder="Confirm new password"
                type="password"
                value={confirmPassword}
              />
            </div>
          </div>

          <button className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50" disabled={isLoading} onClick={() => void handleSubmit()} type="button">
            {isLoading ? "Resetting..." : "Reset Password"}
          </button>
        </div>

        <div className="mt-6 text-center">
          <Link className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700" to="/login">
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
