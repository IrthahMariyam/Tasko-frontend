import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { UserPlus, Users, UserRoundCheck, UserRoundX } from "lucide-react";
import DashboardShell from "./DashboardShell";
import { adminNavItems, userNavItems } from "../utils/navItems";
import InviteMemberModal from "../../users/components/InviteMemberModal";
import { membersService, type Member } from "../../users/api/users.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";

type DashboardProps = { userName: string; userRole?: string };

export default function Dashboard({ userName, userRole }: DashboardProps) {
  return userRole?.toUpperCase() === "ADMIN" ? (
    <AdminDashboard userName={userName} userRole={userRole} />
  ) : (
    <UserDashboard userName={userName} userRole={userRole} />
  );
}

function AdminDashboard({ userName, userRole }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await membersService.getMembers({
        page,
        limit,
        search: search || undefined,
      });
      setMembers(res.data ?? []);
      setTotal(res.meta?.total ?? 0);
    } catch (caughtError) {
      setError(getApiErrorMessage(caughtError));
    } finally {
      setLoading(false);
    }
  }, [limit, page, search]);

  useEffect(() => {
    void loadMembers();
  }, [loadMembers]);
  const navItems = adminNavItems.map((item) => ({
    ...item,
    active: item.label === activeTab,
    onClick: () => setActiveTab(item.label),
  }));
  const active = members.filter((member) => member.status === "ACTIVE").length;
  const blocked = members.filter(
    (member) => member.status === "BLOCKED",
  ).length;

  return (
    <>
      <DashboardShell
        navItems={navItems}
        userName={userName}
        userRole={userRole ?? "Admin"}
      >
        <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-7">
            <div className="mb-4">
              <h1 className="text-2xl font-bold">
                {activeTab === "Members" ? "Members" : " Dashboard"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Manage your Tasko workspace members.
              </p>
            </div>
            {activeTab === "Members" ? (
              <div className="flex items-center gap-3">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name or email"
                  className="flex-1 rounded-md border px-3 py-2"
                />
                <button
                  onClick={() => {
                    setPage(1);
                    void loadMembers();
                  }}
                  className="rounded bg-slate-100 px-3 py-2"
                >
                  Search
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  onClick={() => setIsInviteOpen(true)}
                  type="button"
                >
                  <UserPlus className="h-4 w-4" />
                  Invite member
                </button>
              </div>
            ) : (
              <button
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                onClick={() => setIsInviteOpen(true)}
                type="button"
              >
                <UserPlus className="h-4 w-4" />
                Invite member
              </button>
            )}
          </div>
          {error ? (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : null}
          {activeTab === "Dashboard" ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat
                icon={<Users className="h-5 w-5 text-blue-600" />}
                label="Total users"
                value={total}
              />
              <Stat
                icon={<UserRoundCheck className="h-5 w-5 text-emerald-600" />}
                label="Active users"
                value={active}
              />
              <Stat
                icon={<UserRoundX className="h-5 w-5 text-rose-600" />}
                label="Blocked users"
                value={blocked}
              />
            </div>
          ) : (
            <MemberTable
              members={members}
              loading={loading}
              loadMembers={loadMembers}
              page={page}
              setPage={setPage}
              total={total}
              limit={limit}
            />
          )}
        </section>
      </DashboardShell>
      <InviteMemberModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onSuccess={() => void loadMembers()}
      />
    </>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-slate-50">
        {icon}
      </div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-600">{label}</p>
    </article>
  );
}

function MemberTable({
  members,
  loading,
  loadMembers,
  page,
  setPage,
  total,
  limit,
}: {
  members: Member[];
  loading: boolean;
  loadMembers: () => Promise<void>;
  page: number;
  setPage: (p: number) => void;
  total: number;
  limit: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Role</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {loading ? (
            <tr>
              <td className="px-5 py-8 text-center text-slate-500" colSpan={5}>
                Loading members…
              </td>
            </tr>
          ) : members.length === 0 ? (
            <tr>
              <td className="px-5 py-8 text-center text-slate-500" colSpan={5}>
                No members found.
              </td>
            </tr>
          ) : (
            members.map((member) => (
              <tr key={member.email}>
                <td className="px-5 py-4 font-medium">{member.name}</td>
                <td className="px-5 py-4 text-slate-600">{member.email}</td>
                <td className="px-5 py-4">
                  {member.role === "ADMIN" ? "Admin" : "User"}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={
                      member.status === "ACTIVE"
                        ? "text-emerald-700"
                        : "text-rose-700"
                    }
                  >
                    {member.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  {member.status === "ACTIVE" ? (
                    <button
                      onClick={async () => {
                        await membersService.blockMember(member.id);
                        void loadMembers();
                      }}
                      className="rounded bg-rose-100 px-3 py-1 text-sm"
                    >
                      Block
                    </button>
                  ) : (
                    <button
                      onClick={async () => {
                        await membersService.unblockMember(member.id);
                        void loadMembers();
                      }}
                      className="rounded bg-emerald-100 px-3 py-1 text-sm"
                    >
                      Unblock
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="text-sm text-slate-600">
          Showing {members.length} of {total} members
        </div>
        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="rounded px-3 py-1 bg-slate-100"
          >
            Prev
          </button>
          <span className="text-sm">Page {page}</span>
          <button
            disabled={page * limit >= total}
            onClick={() => setPage(page + 1)}
            className="rounded px-3 py-1 bg-slate-100"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function UserDashboard({ userName, userRole }: DashboardProps) {
  return (
    <DashboardShell
      navItems={userNavItems}
      userName={userName}
      userRole={userRole ?? "User"}
    >
      <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold">Welcome, {userName}</h1>
        <p className="mt-2 text-sm text-slate-500">
          Your Tasko account is active. Use the sidebar to navigate your
          workspace.
        </p>
      </section>
    </DashboardShell>
  );
}
