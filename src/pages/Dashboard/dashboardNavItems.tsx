import {
  BarChart3,
  Bell,
  CalendarCheck,
  FolderKanban,
  Home,
  ListTodo,
  Settings,
  Tags,
  User,
  Users,
  Zap,
} from "lucide-react";
import type { NavItem } from "./DashboardShell";

export const adminNavItems: NavItem[] = [
  { label: "Dashboard", icon: <Home className="h-4 w-4" />, active: true },
  { label: "Backlog", icon: <ListTodo className="h-4 w-4" /> },
  { label: "Sprints", icon: <Zap className="h-4 w-4" /> },
  { label: "Projects", icon: <FolderKanban className="h-4 w-4" /> },
  { label: "Reports", icon: <BarChart3 className="h-4 w-4" /> },
  { label: "Members", icon: <Users className="h-4 w-4" /> },
  { label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

export const userNavItems: NavItem[] = [
  { label: "My Dashboard", icon: <Home className="h-4 w-4" />, active: true },
  { label: "My Sprint", icon: <Zap className="h-4 w-4" /> },
  { label: "My Tasks", icon: <CalendarCheck className="h-4 w-4" /> },
  { label: "Stories", icon: <FolderKanban className="h-4 w-4" /> },
  { label: "Tags", icon: <Tags className="h-4 w-4" /> },
  { label: "Profile", icon: <User className="h-4 w-4" /> },
  { label: "My Performance", icon: <BarChart3 className="h-4 w-4" /> },
  { label: "Notification", icon: <Bell className="h-4 w-4" /> },
];
