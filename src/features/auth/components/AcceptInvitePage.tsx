import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Lock, Mail, User } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AuthAlert } from "./AuthAlert";
import { authService } from "../../../shared/api/auth.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";
import { TaskoBrand } from "../../dashboard/components/DashboardShell";
import { setPasswordSchema } from "../utils/validators";
import { MESSAGES } from "../../../shared/constants/messages";

type InviteDetails = {
  name: string;
  email: string;
  role: string;
};

export default function AcceptInvitePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = useMemo(() => searchParams.get("token") ?? "", [searchParams]);
  const [invite, setInvite] = useState<InviteDetails | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const verifyInvite = async () => {
      if (!token) {
        setError(MESSAGES.auth.inviteTokenMissing);
        setIsVerifying(false);
        return;
      }

      try {
        const response = await authService.verifyInvite({ token });
        setInvite(response.data);
      } catch (caughtError) {
        setError(getApiErrorMessage(caughtError));
      } finally {
        setIsVerifying(false);
      }
    };

    void verifyInvite();
  }, [token]);

  const handleSubmit = async () => {
    const result = setPasswordSchema.safeParse({ password, confirmPassword });
    if (!result.success) {
      const errorMsg =
        result.error.issues[0]?.message || MESSAGES.common.validationFailed;
      setError(errorMsg);
      return;
    }

    setIsLoading(true);
    try {
      await authService.setPassword({
        token,
        password,
        confirmPassword,
      });
      navigate("/login", {
        replace: true,
        state: { message: MESSAGES.auth.passwordSetSuccessful },
      });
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
          <h1 className="mb-2 text-2xl font-bold text-gray-800">
            Set your password
          </h1>
          <p className="text-sm text-gray-500">
            Complete your Tasko account setup.
          </p>
        </div>

        {error ? <AuthAlert>{error}</AuthAlert> : null}

        {isVerifying ? (
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
            Verifying invite...
          </div>
        ) : invite ? (
          <div className="space-y-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <User className="h-4 w-4 text-blue-600" />
                <span className="font-semibold text-slate-900">
                  {invite.name}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-3 text-sm text-slate-600">
                <Mail className="h-4 w-4 text-blue-600" />
                <span>{invite.email}</span>
              </div>
              <p className="mt-2 text-xs font-semibold uppercase text-slate-500">
                {invite.role === "ADMIN" ? "Admin" : "Employee"}
              </p>
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-gray-700"
                htmlFor="invite-password"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  id="invite-password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Create a password"
                  type="password"
                  value={password}
                />
              </div>
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-gray-700"
                htmlFor="invite-confirm-password"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  id="invite-confirm-password"
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") void handleSubmit();
                  }}
                  placeholder="Confirm password"
                  type="password"
                  value={confirmPassword}
                />
              </div>
            </div>

            <button
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoading}
              onClick={() => void handleSubmit()}
              type="button"
            >
              {isLoading ? "Saving..." : "Set Password"}
            </button>
          </div>
        ) : null}

        <div className="mt-6 text-center">
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
            to="/login"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
