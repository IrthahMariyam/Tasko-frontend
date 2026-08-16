import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

type AuthAlertProps = {
  children: ReactNode;
  variant?: "error" | "success";
};

export function AuthAlert({ children, variant = "error" }: AuthAlertProps) {
  const styles =
    variant === "error"
      ? "border-red-200 bg-red-50 text-red-700"
      : "border-emerald-200 bg-emerald-50 text-emerald-700";

  return (
    <div
      className={`mb-6 flex items-start gap-2 rounded-lg border px-4 py-3 ${styles}`}
    >
      {variant === "error" ? (
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
      ) : null}
      <span className="text-sm">{children}</span>
    </div>
  );
}
