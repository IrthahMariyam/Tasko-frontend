import { useState, type ReactNode } from "react";
import { LogOut, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../../auth/stores/authStore";
import { authService } from "../../../shared/api/auth.service";

export type NavItem = {
  label: string;
  icon: ReactNode;
  active?: boolean;
  onClick?: () => void;
};

export type DashboardShellProps = {
  children: ReactNode;
  navItems: NavItem[];
  userName: string;
  userRole?: string;
};

export function TaskoBrand() {
  return (
    <Link className="flex items-center gap-2 text-gray-900" to="/">
      <img
        alt="Tasko logo"
        className="h-8 w-8 rounded-lg"
        src="/tasko-logo.svg"
      />
      <span className="text-base font-bold">Tasko</span>
    </Link>
  );
}

export default function DashboardShell({
  children,
  navItems,
  userName,
  userRole,
}: DashboardShellProps) {
  const navigate = useNavigate();
  const logout = UserAuth((state) => state.logout);
  const currentUser = UserAuth((state) => state.user);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authService.logout({});
    } finally {
      logout();
      navigate("/login", { replace: true });
      setIsLoggingOut(false);
    }
  };

  const initials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-60 flex-col border-r border-slate-200 bg-white md:flex">
          <div className="flex h-20 items-center px-7">
            <TaskoBrand />
          </div>

          <nav className="flex-1 space-y-2 px-5 py-4">
            {navItems.map((item) => (
              <button
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                  item.active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
                key={item.label}
                onClick={item.onClick}
                type="button"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="border-t border-slate-200 px-5 py-5">
            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
              disabled={isLoggingOut}
              onClick={() => void handleLogout()}
              type="button"
            >
              <LogOut className="h-4 w-4" />
              <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
            </button>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
            <div className="md:hidden">
              <TaskoBrand />
            </div>
            <div className="hidden md:block">
              <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                Tasko workspace
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                {currentUser?.profileImage ? (
                  <img
                    alt={userName}
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-blue-100"
                    src={currentUser.profileImage}
                  />
                ) : (
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    {initials}
                  </div>
                )}
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-semibold text-slate-900">
                    {userName}
                  </p>
                  {userRole ? (
                    <p className="text-xs text-slate-500">{userRole}</p>
                  ) : null}
                </div>
              </div>
            </div>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}
