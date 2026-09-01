import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ChangeEvent, ReactNode } from "react";
import {
  UserPlus,
  Users,
  UserRoundCheck,
  UserRoundX,
  UserCircle2,
  BriefcaseBusiness,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import DashboardShell from "./DashboardShell";
import DesignationManager from "./DesignationManager";
import { superAdminNavItems, adminNavItems, userNavItems } from "../utils/navItems";
import InviteMemberModal from "../../users/components/InviteMemberModal";
import { designationsService, membersService, type Designation, type Member } from "../../../shared/api/user.service";
import { authService } from "../../../shared/api/auth.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";
import { UserAuth } from "../../auth/stores/authStore";
import { MESSAGES } from "../../../shared/constants/messages";
import type { AuthUser } from "../../../entities/user/model/types";

type DashboardProps = { userName: string; userRole?: string };

export default function Dashboard({ userName, userRole }: DashboardProps) {
  const role = userRole?.toUpperCase() ?? "USER";

  if (role === "SUPER_ADMIN" || role === "ADMIN") {
    return <TeamDashboard userName={userName} userRole={role} />;
  }

  return <UserDashboard userName={userName} userRole={role} />;
}

function TeamDashboard({ userName, userRole }: DashboardProps) {
  const role = userRole?.toUpperCase() ?? "ADMIN";
  const currentUser = UserAuth((state) => state.user) as AuthUser | null;
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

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
    const timeoutId = window.setTimeout(() => {
      void loadMembers();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadMembers]);

  const navItems = useMemo(
    () => {
      const items = role === "SUPER_ADMIN" ? superAdminNavItems : adminNavItems;
      return [...items].map((item) => ({
        ...item,
        active: item.label === activeTab,
        onClick: () => setActiveTab(item.label),
      }));
    },
    [activeTab, role],
  );

  const active = members.filter((member) => member.status === "ACTIVE").length;
  const blocked = members.filter((member) => member.status === "BLOCKED").length;

  const userInviteRole = role === "SUPER_ADMIN" ? "ADMIN" : "USER";
  const inviteTitle = role === "SUPER_ADMIN" ? "Invite admin" : "Invite member";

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
                {activeTab === "Profile"
                  ? "Profile"
                  : activeTab === "Members"
                  ? "Members"
                  : activeTab === "Designations"
                  ? "Designations"
                  : "Dashboard"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {activeTab === "Profile"
                  ? "Manage your personal profile details."
                  : activeTab === "Designations"
                  ? "Create and maintain workspace designations."
                  : "Manage your Tasko workspace members."}
              </p>
            </div>

            {activeTab === "Members" ? (
              <div className="flex flex-wrap items-center gap-3">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name or email"
                  className="min-w-0 flex-1 rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => {
                    setPage(1);
                    void loadMembers();
                  }}
                  className="rounded bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                >
                  Search
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  onClick={() => setIsInviteOpen(true)}
                  type="button"
                >
                  <UserPlus className="h-4 w-4" />
                  {inviteTitle}
                </button>
              </div>
            ) : activeTab !== "Profile" && activeTab !== "Designations" ? (
              <button
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                onClick={() => setIsInviteOpen(true)}
                type="button"
              >
                <UserPlus className="h-4 w-4" />
                {inviteTitle}
              </button>
            ) : null}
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
          ) : activeTab === "Profile" ? (
            <ProfilePanel user={currentUser} />
          ) : activeTab === "Designations" ? (
            <DesignationManager />
          ) : (
            <MemberTable
              members={members}
              loading={loading}
              loadMembers={loadMembers}
              currentUserId={currentUser?.id}
              currentUserRole={role}
              onViewProfile={setSelectedMember}
              page={page}
              setPage={setPage}
              total={total}
              limit={limit}
            />
          )}
        </section>
      </DashboardShell>

      <InviteMemberModal
        defaultRole={userInviteRole as "USER" | "ADMIN"}
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onSuccess={() => void loadMembers()}
        
      />
      <MemberProfileModal
        key={selectedMember?.id ?? "closed"}
        member={selectedMember}
        canEditDesignation={
          (role === "ADMIN" && selectedMember?.role === "USER") ||
          (role === "SUPER_ADMIN" && selectedMember?.role === "ADMIN")
        }
        onClose={() => setSelectedMember(null)}
        onSaved={() => void loadMembers()}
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
  currentUserId,
  currentUserRole,
  onViewProfile,
  page,
  setPage,
  total,
  limit,
}: {
  members: Member[];
  loading: boolean;
  loadMembers: () => Promise<void>;
  currentUserId?: string;
  currentUserRole: string;
  onViewProfile: (member: Member) => void;
  page: number;
  setPage: (p: number) => void;
  total: number;
  limit: number;
}) {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Role</th>
            <th className="px-5 py-4">Designation</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {loading ? (
            <tr>
              <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                Loading members…
              </td>
            </tr>
          ) : members.length === 0 ? (
            <tr>
              <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                No members found.
              </td>
            </tr>
          ) : (
            members.map((member) => (
              <tr key={member.email}>
                <td className="px-5 py-4 font-medium">{member.name}</td>
                <td className="px-5 py-4 text-slate-600">{member.email}</td>
                <td className="px-5 py-4">
                  {member.role === "ADMIN"
                    ? "Admin"
                    : member.role === "SUPER_ADMIN"
                    ? "Super Admin"
                    : "Employee"}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {member.designation || "—"}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={
                      member.status === "ACTIVE"
                        ? "font-medium text-emerald-700"
                        : "font-medium text-rose-700"
                    }
                  >
                    {member.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    {member.id !== currentUserId &&
                    member.role !== "SUPER_ADMIN" ? (
                      <button
                        className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-700 hover:bg-blue-200"
                        onClick={() => onViewProfile(member)}
                      >
                        View
                      </button>
                    ) : null}
                    {member.id === currentUserId ||
                    member.role === "SUPER_ADMIN" ||
                    (currentUserRole === "ADMIN" && member.role !== "USER") ? null : member.status === "ACTIVE" ? (
                      <button
                        onClick={async () => {
                          await membersService.blockMember(member.id);
                          void loadMembers();
                        }}
                        className="rounded bg-rose-100 px-3 py-1 text-sm text-rose-700 hover:bg-rose-200"
                      >
                        Block
                      </button>
                    ) : (
                      <button
                        onClick={async () => {
                          await membersService.unblockMember(member.id);
                          void loadMembers();
                        }}
                        className="rounded bg-emerald-100 px-3 py-1 text-sm text-emerald-700 hover:bg-emerald-200"
                      >
                        Unblock
                      </button>
                    )}
                  </div>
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
        <div className="flex items-center gap-2">          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="rounded bg-slate-100 px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-sm">Page {page} out of {totalPages}</span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="rounded bg-slate-100 px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next 
          </button>
        </div>
      </div>
    </div>
  );
}

function MemberProfileModal({
  member,
  canEditDesignation,
  onClose,
  onSaved,
}: {
  member: Member | null;
  canEditDesignation: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [designation, setDesignation] = useState("");
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void designationsService
        .list()
        .then((response) => setDesignations(response.data ?? []))
        .catch(() => setDesignations([]));
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!member) return null;

  const saveDesignation = async () => {
    const value = designation.trim();
    if (!value) {
      setError("Designation is required.");
      return;
    }

    setIsSaving(true);
    setError("");
    try {
      await membersService.updateDesignation(member.id, value);
      onSaved();
      onClose();
    } catch (caughtError) {
      setError(getApiErrorMessage(caughtError));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <section className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="flex items-start gap-4">
          {member.profileImage ? (
            <img
              alt={member.name}
              className="h-14 w-14 rounded-full object-cover"
              src={member.profileImage}
            />
          ) : (
            <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-100 font-bold text-blue-700">
              {member.name.slice(0, 1).toUpperCase()}
            </div>
          )}
          <div>
            <h2 className="text-lg font-bold text-slate-900">{member.name}</h2>
            <p className="text-sm text-slate-600">{member.email}</p>
            <p className="mt-1 text-xs font-semibold uppercase text-slate-500">
              Employee · Joined {member.joiningDate ? new Date(member.joiningDate).toLocaleDateString() : "N/A"}
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm font-semibold text-slate-700">Designation</p>
        {canEditDesignation ? (
          <select
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            id="member-designation"
            onChange={(event) => setDesignation(event.target.value)}
            value={designation}
          >
            <option value="">Select designation</option>
            {designations.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        ) : (
          <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
            {member.designation || "Not assigned"}
          </p>
        )}
        {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}

        <div className="mt-6 flex justify-end gap-3">
          <button
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            onClick={onClose}
            type="button"
          >
            Cancel
          </button>
          {canEditDesignation ? (
            <button
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              disabled={isSaving}
              onClick={() => void saveDesignation()}
              type="button"
            >
              {isSaving ? "Saving..." : "Save designation"}
            </button>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function UserDashboard({ userName, userRole }: DashboardProps) {
  const currentUser = UserAuth((state) => state.user) as AuthUser | null;
  const [activeTab, setActiveTab] = useState("Dashboard");

  const navItems = userNavItems.map((item) => ({
    ...item,
    active: item.label === activeTab,
    onClick: () => setActiveTab(item.label),
  }));

  return (
    <DashboardShell
      navItems={navItems}
      userName={userName}
      userRole={userRole ?? "User"}
    >
      <section className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === "Profile" ? (
          <ProfilePanel user={currentUser} />
        ) : (
          <>
            <h1 className="text-2xl font-bold">Welcome, {userName}</h1>
            <p className="mt-2 text-sm text-slate-500">
              Your Tasko account is active. Use the sidebar to navigate your workspace.
            </p>
          </>
        )}
      </section>
    </DashboardShell>
  );
}

function ProfilePanel({ user }: { user: AuthUser | null }) {  
  const navigate = useNavigate();

  const [profileImage, setProfileImage] = useState<string>(
    user?.profileImage && user.profileImage.trim() ? user.profileImage : "",
  );
  const [imageError, setImageError] = useState("");
  const [otperror, setError] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);


  const initials = (user?.name ?? "User")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 4 * 1024 * 1024) {
      setImageError(MESSAGES.profile.imageTooLarge);
      return;
    }

    setImageError("");
    setIsUploadingImage(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const image = String(reader.result ?? "");
      try {
        const response = await authService.updateProfileImage(image);
        const updatedUser = response.data?.user;
        if (!updatedUser) throw new Error(MESSAGES.profile.imageSaveFailed);
        UserAuth.getState().login(updatedUser, UserAuth.getState().token ?? "");
        setProfileImage(updatedUser.profileImage ?? "");
      } catch (error) {
        setImageError(getApiErrorMessage(error));
      } finally {
        setIsUploadingImage(false);
      }
    };
    reader.onerror = () => {
      setImageError(MESSAGES.profile.imageReadFailed);
      setIsUploadingImage(false);
    };
    reader.readAsDataURL(file);
  };

 const sendOtp = async () => {
        setError("");
    try {
      await authService.forgotPassword({ email: user?.email ?? "" });
      navigate("/verify-forgot-otp", {
        state: { email: user?.email ?? "" },
      });
      alert(MESSAGES.profile.passwordChangeOtpSent);
    } catch (otperror) {
      setError(getApiErrorMessage(otperror));
    } 
           
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center text-center">
          {profileImage ? (
            <img
              alt={user?.name ?? "User profile"}
              className="h-28 w-28 rounded-full object-cover ring-4 ring-blue-50"
              src={profileImage}
            />
          ) : (
            <div className="grid h-28 w-28 place-items-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700 ring-4 ring-blue-50">
              {initials}
            </div>
          )}
          <h2 className="mt-4 text-xl font-bold">{user?.name ?? "User"}</h2>
          <p className="mt-1 text-sm text-slate-500">
            {(user?.role ?? "USER").replace("_", " ")}
          </p>
          <label className="mt-5 inline-flex cursor-pointer rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200">
            {isUploadingImage ? "Uploading..." : "Upload photo"}
            <input
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              type="file"
            />
          </label>
          <button
            className="mt-3 rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50"
            type="button"
            onClick={() => void sendOtp()}
          >
            Change password
          </button>
          {(otperror || imageError) ? (
            <p className="mt-2 text-sm text-rose-600">{otperror || imageError}</p>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-6 md:grid-cols-2">
          <InfoCard
            icon={<UserCircle2 className="h-4 w-4 text-blue-600" />}
            label="Name"
            value={user?.name ?? "N/A"}
          />
          <InfoCard
            icon={<BriefcaseBusiness className="h-4 w-4 text-violet-600" />}
            label="Designation"
            value={user?.designation || "Not assigned"}
          />
          <InfoCard
            icon={<ShieldCheck className="h-4 w-4 text-emerald-600" />}
            label="Role"
            value={(user?.role ?? "USER").replace("_", " ")}
          />
          <InfoCard
            icon={<CalendarDays className="h-4 w-4 text-amber-600" />}
            label="Joining date"
            value={
              user?.joiningDate
                ? new Date(user.joiningDate).toLocaleDateString()
                : "N/A"
            }
          />
          <InfoCard
            icon={<Users className="h-4 w-4 text-sky-600" />}
            label="Status"
            value={user?.status ?? "ACTIVE"}
          />
          <InfoCard
            icon={<UserRoundCheck className="h-4 w-4 text-indigo-600" />}
            label="Email"
            value={user?.email ?? "N/A"}
          />
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="mb-3 flex items-center gap-2 text-slate-600">
        {icon}
        <span className="text-xs font-semibold uppercase tracking-wide">
          {label}
        </span>
      </div>
      <p className="text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
