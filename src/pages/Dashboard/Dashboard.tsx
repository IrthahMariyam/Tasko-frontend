import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { UserPlus, Users, UserRoundCheck, UserRoundX } from "lucide-react";
import DashboardShell from "./DashboardShell";
import { adminNavItems, userNavItems } from "./dashboardNavItems";
import InviteMemberModal from "./InviteMemberModal";
import { authService, getApiErrorMessage } from "../../services/authService";

type DashboardProps = { userName: string; userRole?: string };
type Member = { name: string; email: string; role: string; status: string };

export default function Dashboard({ userName, userRole }: DashboardProps) {
  return userRole?.toUpperCase() === "ADMIN"
    ? <AdminDashboard userName={userName} userRole={userRole} />
    : <UserDashboard userName={userName} userRole={userRole} />;
}

function AdminDashboard({ userName, userRole }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const loadMembers = async () => {
    setLoading(true); setError("");
    try { setMembers((await authService.getAllMembers()).data ?? []); }
    catch (caughtError) { setError(getApiErrorMessage(caughtError)); }
    finally { setLoading(false); }
  };

  useEffect(() => { void loadMembers(); }, []);
  const navItems = adminNavItems.map((item) => ({ ...item, active: item.label === activeTab, onClick: () => setActiveTab(item.label) }));
  const total = members.length;
  const active = members.filter((member) => member.status === "ACTIVE").length;
  const blocked = members.filter((member) => member.status === "BLOCKED").length;

  return <>
    <DashboardShell navItems={navItems} userName={userName} userRole={userRole ?? "Admin"}>
      <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold">{activeTab === "Members" ? "Members" : " Dashboard"}</h1><p className="mt-1 text-sm text-slate-500">Manage your Tasko workspace members.</p></div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700" onClick={() => setIsInviteOpen(true)} type="button"><UserPlus className="h-4 w-4" />Invite member</button>
        </div>
        {error ? <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
        {activeTab === "Dashboard" ? <div className="grid gap-4 sm:grid-cols-3">
          <Stat icon={<Users className="h-5 w-5 text-blue-600" />} label="Total users" value={total} />
          <Stat icon={<UserRoundCheck className="h-5 w-5 text-emerald-600" />} label="Active users" value={active} />
          <Stat icon={<UserRoundX className="h-5 w-5 text-rose-600" />} label="Blocked users" value={blocked} />
        </div> : <MemberTable members={members} loading={loading} />}
      </section>
    </DashboardShell>
    <InviteMemberModal isOpen={isInviteOpen} onClose={() => setIsInviteOpen(false)} onSuccess={() => void loadMembers()} />
  </>;
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: number }) {
  return <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-slate-50">{icon}</div><p className="text-3xl font-bold">{value}</p><p className="mt-1 text-sm font-medium text-slate-600">{label}</p></article>;
}

function MemberTable({ members, loading }: { members: Member[]; loading: boolean }) {
  return <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="px-5 py-4">Name</th><th className="px-5 py-4">Email</th><th className="px-5 py-4">Role</th><th className="px-5 py-4">Status</th></tr></thead><tbody className="divide-y divide-slate-200">{loading ? <tr><td className="px-5 py-8 text-center text-slate-500" colSpan={4}>Loading members…</td></tr> : members.length === 0 ? <tr><td className="px-5 py-8 text-center text-slate-500" colSpan={4}>No members found.</td></tr> : members.map((member) => <tr key={member.email}><td className="px-5 py-4 font-medium">{member.name}</td><td className="px-5 py-4 text-slate-600">{member.email}</td><td className="px-5 py-4">{member.role === "ADMIN" ? "Admin" : "User"}</td><td className="px-5 py-4"><span className={member.status === "ACTIVE" ? "text-emerald-700" : "text-rose-700"}>{member.status}</span></td></tr>)}</tbody></table></div>;
}

function UserDashboard({ userName, userRole }: DashboardProps) {
  return <DashboardShell navItems={userNavItems} userName={userName} userRole={userRole ?? "User"}><section className="flex-1 px-4 py-6 sm:px-6 lg:px-8"><h1 className="text-2xl font-bold">Welcome, {userName}</h1><p className="mt-2 text-sm text-slate-500">Your Tasko account is active. Use the sidebar to navigate your workspace.</p></section></DashboardShell>;
}
