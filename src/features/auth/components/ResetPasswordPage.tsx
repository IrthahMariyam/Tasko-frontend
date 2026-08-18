import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthAlert } from "./AuthAlert";
import { authService } from "../../../shared/api/auth.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";
import { resetPasswordSchema } from "../utils/validators";
import { MESSAGES } from "../../../shared/constants/messages";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const email = (useLocation().state as { email?: string } | null)?.email ?? "";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!email) navigate("/forgot-password", { replace: true });
  }, [email, navigate]);

  const submit = async () => {
    const result = resetPasswordSchema.safeParse({
      newPassword,
      confirmPassword,
    });
    if (!result.success) {
      const errorMsg =
        result.error.issues[0]?.message || MESSAGES.common.validationFailed;
      setError(errorMsg);
      return;
    }
    setLoading(true);
    setError("");
    try {
      await authService.resetPassword({ email, newPassword, confirmPassword });
      navigate("/login", {
        replace: true,
        state: { message: MESSAGES.auth.passwordResetSuccessful },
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
        <h1 className="text-2xl font-bold">Set a new password</h1>
        {error && <AuthAlert>{error}</AuthAlert>}
        <input
          className="mt-6 w-full rounded-lg border p-3"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="New password"
        />
        <input
          className="mt-3 w-full rounded-lg border p-3"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm password"
        />
        <button
          className="mt-4 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white"
          disabled={loading}
          onClick={() => void submit()}
          type="button"
        >
          {loading ? "Saving..." : "Reset password"}
        </button>
      </div>
    </div>
  );
}
