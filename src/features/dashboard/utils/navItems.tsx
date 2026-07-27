import { Home, Users } from "lucide-react";
import type { NavItem } from "../components/DashboardShell";

export const adminNavItems: NavItem[] = [
  { label: "Dashboard", icon: <Home className="h-4 w-4" />, active: true },
  { label: "Members", icon: <Users className="h-4 w-4" /> },
];

export const userNavItems: NavItem[] = [
  { label: "Dashboard", icon: <Home className="h-4 w-4" />, active: true },
];
