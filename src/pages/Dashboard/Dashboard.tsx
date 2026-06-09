import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  GitPullRequest,
  ListTodo,
  MessageSquare,
  Search,
  Sparkles,
  Tags,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import DashboardShell from "./DashboardShell";
import { adminNavItems, userNavItems } from "./dashboardNavItems";
import InviteMemberModal from "./InviteMemberModal";
import { authService, getApiErrorMessage } from "../../services/authService";

type DashboardProps = {
  userName: string;
  userRole?: string;
};

export default function Dashboard({ userName, userRole }: DashboardProps) {
  if (userRole?.toUpperCase() === "ADMIN") {
    return <AdminDashboard userName={userName} userRole={userRole} />;
  }

  return <EmployeeDashboard userName={userName} userRole={userRole} />;
}

function AdminDashboard({ userName, userRole }: { userName: string; userRole?: string }) {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [members, setMembers] = useState<Array<{ name: string; email: string; role: string; status: string }>>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [membersError, setMembersError] = useState("");

  const fetchMembers = async () => {
    setLoadingMembers(true);
    setMembersError("");
    try {
      const response = await authService.getAllMembers();
      setMembers(response.data || []);
    } catch (err) {
      setMembersError(getApiErrorMessage(err));
    } finally {
      setLoadingMembers(false);
    }
  };

  const navItems = adminNavItems.map((item) => ({
    ...item,
    active: activeTab === item.label,
    onClick: () => {
      setActiveTab(item.label);
      if (item.label === "Members") {
        void fetchMembers();
      }
    },
  }));

  const stats = [
    { label: "Backlog Items", value: "148", icon: <ListTodo className="h-5 w-5 text-blue-600" />, bg: "bg-blue-50" },
    { label: "Active Sprints", value: "6", icon: <Zap className="h-5 w-5 text-emerald-600" />, bg: "bg-emerald-50" },
    { label: "Open PR Links", value: "19", icon: <GitPullRequest className="h-5 w-5 text-violet-600" />, bg: "bg-violet-50" },
    { label: "Blocked Tasks", value: "7", icon: <AlertCircle className="h-5 w-5 text-red-600" />, bg: "bg-red-50" },
  ];

  const backlog = [
    { id: "TASKO-124", title: "Convert invite flow into user story", type: "Story", priority: "High" },
    { id: "TASKO-118", title: "Split auth bugs from onboarding epic", type: "Task", priority: "Medium" },
    { id: "TASKO-112", title: "Add project role permissions", type: "Story", priority: "High" },
  ];

  const sprints = [
    { name: "Sprint 14", scope: "36 issues", health: "On track", progress: "72%" },
    { name: "Mobile Sync", scope: "18 issues", health: "At risk", progress: "48%" },
    { name: "Admin Console", scope: "24 issues", health: "On track", progress: "64%" },
  ];

  const pullRequests = [
    { issue: "TASKO-118", pr: "#342", status: "Review", owner: "Nikhil" },
    { issue: "TASKO-109", pr: "#337", status: "Merged", owner: "Anu" },
    { issue: "TASKO-101", pr: "#331", status: "Checks failed", owner: "Farhan" },
  ];

  return (
    <>
      <DashboardShell navItems={navItems} userName={userName} userRole={userRole ?? "Admin"}>
        {activeTab === "Members" ? (
          <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Workspace Members</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your organization's members, invite new users, and update roles.</p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                <button
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  onClick={() => setIsInviteOpen(true)}
                  type="button"
                >
                  <UserPlus className="h-4 w-4" />
                  Invite member
                </button>
              </div>
            </div>

            {membersError ? (
              <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {membersError}
              </div>
            ) : null}

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm text-slate-500">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-700">
                    <tr>
                      <th className="px-6 py-4 font-medium" scope="col">Name</th>
                      <th className="px-6 py-4 font-medium" scope="col">Email Address</th>
                      <th className="px-6 py-4 font-medium" scope="col">Role</th>
                      <th className="px-6 py-4 font-medium" scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {loadingMembers ? (
                      <tr>
                        <td className="px-6 py-8 text-center text-slate-400" colSpan={4}>
                          <div className="flex items-center justify-center gap-2">
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-400 border-t-transparent"></span>
                            Loading members...
                          </div>
                        </td>
                      </tr>
                    ) : members.length === 0 ? (
                      <tr>
                        <td className="px-6 py-8 text-center text-slate-400" colSpan={4}>
                          No members found.
                        </td>
                      </tr>
                    ) : (
                      members.map((member) => (
                        <tr className="hover:bg-slate-50/80 transition-colors" key={member.email}>
                          <td className="px-6 py-4 font-medium text-slate-900">{member.name}</td>
                          <td className="px-6 py-4 text-slate-600">{member.email}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ${
                              member.role === "ADMIN" 
                                ? "bg-violet-50 text-violet-700 border border-violet-100" 
                                : "bg-blue-50 text-blue-700 border border-blue-100"
                            }`}>
                              {member.role === "ADMIN" ? "Admin" : "Employee"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium border ${
                              member.status === "ACTIVE"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                : member.status === "PENDING"
                                ? "bg-amber-50 text-amber-700 border-amber-100"
                                : "bg-rose-50 text-rose-700 border-rose-100"
                            }`}>
                              {member.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : (
          <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Admin Workspace</h1>
                <p className="mt-1 text-sm text-slate-500">Plan backlog, monitor sprint health, and track delivery signals.</p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700" onClick={() => setIsInviteOpen(true)} type="button">
                  <UserPlus className="h-4 w-4" />
                  Invite member
                </button>
                <div className="relative w-full sm:w-80">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Search issues, users, PRs" type="search" />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm" key={stat.label}>
                  <div className={`mb-4 grid h-10 w-10 place-items-center rounded-lg ${stat.bg}`}>{stat.icon}</div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="mt-1 text-sm font-medium text-slate-600">{stat.label}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_1fr]">
              <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">Backlog Triage</h2>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">Admin view</span>
                </div>
                <div className="space-y-3">
                  {backlog.map((item) => (
                    <div className="rounded-lg border border-slate-200 p-3" key={item.id}>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-bold text-slate-900">{item.id}</p>
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{item.type}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-700">{item.title}</p>
                      <p className="mt-2 text-xs font-semibold text-orange-600">{item.priority} priority</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-base font-bold text-slate-900">Sprint Control</h2>
                <div className="space-y-4">
                  {sprints.map((sprint) => (
                    <div key={sprint.name}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-bold text-slate-900">{sprint.name}</p>
                          <p className="text-slate-500">{sprint.scope}</p>
                        </div>
                        <p className={sprint.health === "At risk" ? "font-semibold text-red-600" : "font-semibold text-emerald-600"}>{sprint.health}</p>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full rounded-full bg-blue-600" style={{ width: sprint.progress }} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <section className="mt-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-base font-bold text-slate-900">Git Pull Request Sync</h2>
              <div className="grid gap-3 md:grid-cols-3">
                {pullRequests.map((item) => (
                  <article className="rounded-lg border border-slate-200 p-4" key={item.pr}>
                    <div className="mb-3 flex items-center gap-2">
                      <GitPullRequest className="h-4 w-4 text-violet-600" />
                      <p className="text-sm font-bold text-slate-900">{item.issue} / PR {item.pr}</p>
                    </div>
                    <p className="text-sm text-slate-600">{item.status}</p>
                    <p className="mt-2 text-xs text-slate-500">Owner: {item.owner}</p>
                  </article>
                ))}
              </div>
            </section>
          </section>
        )}
      </DashboardShell>
      <InviteMemberModal isOpen={isInviteOpen} onClose={() => setIsInviteOpen(false)} onSuccess={() => { if (activeTab === "Members") void fetchMembers(); }} />
    </>
  );
}

function EmployeeDashboard({ userName, userRole }: { userName: string; userRole?: string }) {
  const tasks = [
    { id: "TASKO-118", title: "Fix login redirect and role dashboard", status: "In Progress", tag: "auth", pr: "#342" },
    { id: "TASKO-119", title: "Add OTP validation messages", status: "Review", tag: "frontend", pr: "#343" },
    { id: "TASKO-121", title: "Write user story acceptance criteria", status: "To Do", tag: "story", pr: "-" },
  ];

  const stories = [
    "As an admin, I can plan backlog items into a sprint.",
    "As an employee, I can see my assigned tasks and linked PRs.",
    "As a reviewer, I can comment on task progress before merge.",
  ];

  return (
    <DashboardShell navItems={userNavItems} userName={userName} userRole={userRole ?? "Employee"}>
      <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-slate-900">My Sprint Board</h1>
          <p className="mt-1 text-sm text-slate-500">Your assigned stories, tasks, comments, tags, and PR links.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Assigned Tasks", value: "9", icon: <ListTodo className="h-5 w-5 text-blue-600" /> },
            { label: "In Review", value: "2", icon: <Clock3 className="h-5 w-5 text-orange-600" /> },
            { label: "Comments", value: "14", icon: <MessageSquare className="h-5 w-5 text-violet-600" /> },
            { label: "Done This Week", value: "6", icon: <CheckCircle2 className="h-5 w-5 text-emerald-600" /> },
          ].map((item) => (
            <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm" key={item.label}>
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-slate-50">{item.icon}</div>
              <p className="text-2xl font-bold text-slate-900">{item.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">{item.label}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-base font-bold text-slate-900">My Tasks</h2>
            <div className="space-y-3">
              {tasks.map((task) => (
                <article className="rounded-lg border border-slate-200 p-4" key={task.id}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{task.id}</p>
                      <p className="mt-1 text-sm text-slate-700">{task.title}</p>
                    </div>
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{task.status}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-700"><Tags className="h-3 w-3" />{task.tag}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-violet-700"><GitPullRequest className="h-3 w-3" />{task.pr}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700"><MessageSquare className="h-3 w-3" />comment</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-base font-bold text-slate-900">User Stories</h2>
            <div className="space-y-3">
              {stories.map((story) => (
                <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700" key={story}>
                  <Sparkles className="mb-2 h-4 w-4 text-blue-600" />
                  {story}
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">Sprint Collaboration</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-700">Latest comment: "Please attach the API response for TASKO-118."</div>
            <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-700">Backlog pull: TASKO-121 moved into current sprint.</div>
            <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-700">PR automation: linked commits update task status automatically.</div>
          </div>
        </section>
      </section>
    </DashboardShell>
  );
}
