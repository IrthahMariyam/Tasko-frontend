import { Home, Users, UserCircle2 } from "lucide-react";
import type { NavItem } from "../components/DashboardShell";

export const superAdminNavItems: NavItem[] = [
	{ label: "Dashboard", icon: <Home className="h-4 w-4" />, active: true },
	{ label: "Members", icon: <Users className="h-4 w-4" /> },
  { label: "Designations", icon: <UserCircle2 className="h-4 w-4" /> },
];

export const adminNavItems: NavItem[] = [
	{ label: "Dashboard", icon: <Home className="h-4 w-4" />, active: true },
	{ label: "Members", icon: <Users className="h-4 w-4" /> },
	{ label: "Profile", icon: <UserCircle2 className="h-4 w-4" /> },
];

export const userNavItems: NavItem[] = [
	{ label: "Dashboard", icon: <Home className="h-4 w-4" />, active: true },
	{ label: "Profile", icon: <UserCircle2 className="h-4 w-4" /> },
];
