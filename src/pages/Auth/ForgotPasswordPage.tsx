import { useState } from "react";
import { ArrowLeft, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthAlert } from "../../components/AuthAlert";
import { authService, getApiErrorMessage } from "../../services/authService";
import { TaskoBrand } from "../Dashboard/DashboardShell";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    setError("");
    setSuccess("");

    if (!normalizedEmail) {
      setError("Please enter your email address");
      return;
    }

    if (!emailPattern.test(normalizedEmail)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    try {
      await authService.ForgotPassword({ email: normalizedEmail });
      setSuccess("Password reset instructions have been sent to your email.");
      navigate("/verify-otp", { state: { email: normalizedEmail, token: normalizedEmail,purpose: "forgot-password", } });
      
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
          <h1 className="mb-2 text-2xl font-bold text-gray-800">Forgot password?</h1>
          <p className="text-sm text-gray-500">Enter your email and we will send instructions to reset your password.</p>
        </div>

        {success ? <AuthAlert variant="success">{success}</AuthAlert> : null}

        {error ? (
          <AuthAlert>{error}</AuthAlert>
        ) : null}

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="forgot-email">
              Email Address
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                id="forgot-email"
                onChange={(event) => setEmail(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") void handleSubmit();
                }}
                placeholder="admin@tasko.com"
                type="email"
                value={email}
              />
            </div>
          </div>

          <button className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50" disabled={isLoading} onClick={() => void handleSubmit()} type="button">
            {isLoading ? "Sending..." : "Send Otp"}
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
