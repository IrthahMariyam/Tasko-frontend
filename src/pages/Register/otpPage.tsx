import { useEffect, useState } from "react";
import { MailCheck } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthAlert } from "../../components/AuthAlert";
import { OtpInput } from "../../components/OtpInput";
import { useResendotp } from "../../hooks/useResendotp";
import { useVerify } from "../../hooks/useVerify";
import { getApiErrorMessage,authService } from "../../services/authService";

type LocationState = {
  email?: string;
  token?: string;
  purpose?: "register" | "forgot-password";
};

export default function OtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading: isVerifying, verifyOtp } = useVerify();
  const { isLoading: isResending, resendOtp } = useResendotp();
  const state = location.state as LocationState | null;
  const email = state?.email ?? "";
  const token = state?.token ?? email;
  const purpose = state?.purpose ?? "register";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [resendSeconds, setResendSeconds] = useState(60);

  useEffect(() => {
    if (!email) navigate("/register", { replace: true });
  }, [email, navigate]);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timerId = window.setInterval(() => {
      setResendSeconds((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [resendSeconds]);

  const validate = () => {
    if (!otp.trim()) return "Please enter the OTP";
    if (!/^\d{6}$/.test(otp.trim())) return "Enter the 6 digit OTP";
    return "";
  };

  const handleVerify = async () => {
  const validationError = validate();

  setError(validationError);
  setMessage("");

  if (validationError || !email) return;

  try {

    
    if (purpose === "forgot-password") {

      await authService.verifyForgotOtp({
        email,
        otp: otp.trim(),
      });

      navigate("/reset-password", {
        replace: true,
        state: { email },
      });

    }

    
    else {

      await verifyOtp({
        token: email,
        otp: otp.trim(),
      });

      navigate("/login", {
        replace: true,
        state: {
          message:
            "Account verified. Please login.",
        },
      });
    }

  } catch (caughtError) {
    setError(
      getApiErrorMessage(caughtError)
    );
  }
};

  const handleResend = async () => {
    if (resendSeconds > 0 || !token) return;

    setError("");
    setMessage("");
    try {
      const result = await resendOtp({ token });
      setMessage(result.data?.message ?? result.message ?? "OTP sent again");
      setResendSeconds(60);
    } catch (caughtError) {
      setError(getApiErrorMessage(caughtError));
    }
  };

  const isLoading = isVerifying || isResending;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4 font-sans">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg md:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
            <MailCheck className="h-7 w-7 text-blue-600" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-gray-800">Verify your email</h1>
          <p className="text-sm text-gray-500">
            Enter the OTP sent to <span className="font-semibold text-gray-700">{email}</span>
          </p>
        </div>

        {error ? (
          <AuthAlert>{error}</AuthAlert>
        ) : null}

        {message ? (
          <AuthAlert variant="success">{message}</AuthAlert>
        ) : null}

        <div className="space-y-5">
          <OtpInput onChange={setOtp} onSubmit={() => void handleVerify()} value={otp} />

          <button className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50" disabled={isLoading} onClick={() => void handleVerify()} type="button">
            {isLoading ? "Verifying..." : "Verify OTP"}
          </button>

          <button className="w-full rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-400" disabled={isLoading || resendSeconds > 0} onClick={() => void handleResend()} type="button">
            {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : "Resend OTP"}
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          Wrong email?{" "}
          <Link className="font-medium text-blue-600 hover:text-blue-700" to="/register">
            Register again
          </Link>
        </div>
      </div>
    </div>
  );
}
