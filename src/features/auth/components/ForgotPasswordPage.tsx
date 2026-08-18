import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthAlert } from "./AuthAlert";
import { authService } from "../../../shared/api/auth.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";
import { forgotPasswordSchema } from "../utils/validators";
import { MESSAGES } from "../../../shared/constants/messages";
import { UserAuth } from "../stores/authStore";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const user = UserAuth((state) => state.user);

  if (user?.role === "SUPER_ADMIN") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-blue-50 p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg text-center">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="mt-2 text-sm text-gray-500">
            Super admin accounts cannot reset passwords.
          </p>
          <Link
            className="mt-5 block text-center text-sm text-blue-600"
            to="/dashboard"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const result = forgotPasswordSchema.safeParse({
      email: email.trim().toLowerCase(),
    });
    if (!result.success) {
      setError(
        result.error.issues[0]?.message || MESSAGES.common.validationFailed,
      );
      return;
    }
    setLoading(true);
    setError("");
    try {
      await authService.forgotPassword({ email: email.trim().toLowerCase() });
      navigate("/verify-forgot-otp", {
        state: { email: email.trim().toLowerCase() },
      });
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-blue-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold">Forgot password</h1>
        <p className="mt-2 text-sm text-gray-500">
          Enter your email to receive an OTP. Super admin passwords cannot be reset.
        </p>
        {error && <AuthAlert>{error}</AuthAlert>}
        <input
          className="mt-6 w-full rounded-lg border p-3"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <button
          className="mt-4 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white disabled:opacity-50"
          disabled={loading}
          onClick={() => void submit()}
          type="button"
        >
          {loading ? "Sending..." : "Send OTP"}
        </button>
        <Link
          className="mt-5 block text-center text-sm text-blue-600"
          to="/login"
        >
          Back to login
        </Link>
      </div>
    </div>
  );
}
