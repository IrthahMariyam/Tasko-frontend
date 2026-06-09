import type { ReactNode } from "react";
import {
  Bell,
  ChevronDown,
  LogOut,
  Moon,
  Sparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../../store/store";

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
      <img alt="Tasko logo" className="h-8 w-8 rounded-lg" src="/tasko-logo.svg" />
      <span className="text-base font-bold">Tasko</span>
    </Link>
  );
}

export default function DashboardShell({ children, navItems, userName, userRole }: DashboardShellProps) {
  const navigate = useNavigate();
  const logout = UserAuth((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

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
                  item.active ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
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
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50" onClick={handleLogout} type="button">
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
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
              <button className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100" title="Toggle theme" type="button">
                <Moon className="h-5 w-5" />
              </button>
              <button className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100" title="Notifications" type="button">
                <Bell className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                  {userName
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-semibold text-slate-900">{userName}</p>
                  {userRole ? <p className="text-xs text-slate-500">{userRole}</p> : null}
                </div>
                <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
              </div>
            </div>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}
