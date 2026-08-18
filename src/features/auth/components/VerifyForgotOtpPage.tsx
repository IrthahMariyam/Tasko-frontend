import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { OtpInput } from "./OtpInput";
import { AuthAlert } from "./AuthAlert";
import { authService } from "../../../shared/api/auth.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";
import { verifyOtpSchema } from "../utils/validators";
import { MESSAGES } from "../../../shared/constants/messages";

export default function VerifyForgotOtpPage() {
  const navigate = useNavigate();
  const email = (useLocation().state as { email?: string } | null)?.email ?? "";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!email) navigate("/forgot-password", { replace: true });
  }, [email, navigate]);

  const verify = async () => {
    const result = verifyOtpSchema.safeParse({ otp });
    if (!result.success) {
      setError(
        result.error.issues[0]?.message || MESSAGES.common.validationFailed,
      );
      return;
    }
    setLoading(true);
    setError("");
    try {
      await authService.verifyForgotOtp({ email, otp });
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await authService.resendForgotOtp({ email });
      setMessage(result.message ?? MESSAGES.auth.otpSentAgain);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-blue-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold">Verify OTP</h1>
        <p className="mt-2 text-sm text-gray-500">
          Enter the OTP sent to {email}
        </p>
        {error && <AuthAlert>{error}</AuthAlert>}
        {message && <AuthAlert variant="success">{message}</AuthAlert>}
        <div className="mt-6">
          <OtpInput
            value={otp}
            onChange={setOtp}
            onSubmit={() => void verify()}
          />
        </div>
        <button
          className="mt-4 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white"
          disabled={loading}
          onClick={() => void verify()}
          type="button"
        >
          Verify OTP
        </button>
        <button
          className="mt-3 w-full rounded-lg border p-3 font-semibold"
          disabled={loading}
          onClick={() => void resend()}
          type="button"
        >
          Resend OTP
        </button>
        <Link
          className="mt-5 block text-center text-sm text-blue-600"
          to="/forgot-password"
        >
          Use another email
        </Link>
      </div>
    </div>
  );
}
