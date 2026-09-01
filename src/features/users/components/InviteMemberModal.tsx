import { useEffect, useState } from "react";
import { ArrowRight, BriefcaseBusiness, Mail, User, X } from "lucide-react";
import { designationsService, membersService, type Designation } from "../../../shared/api/user.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";
import { inviteMemberSchema } from "../../auth/utils/validators";
import { MESSAGES } from "../../../shared/constants/messages";

type InviteMemberModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  defaultRole?: "USER" | "ADMIN";
 
};



export default function InviteMemberModal({
  isOpen,
  onClose,
  onSuccess,
  defaultRole,
 
}: InviteMemberModalProps) {
  const initialRole = defaultRole ?? "USER";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [role, setRole] = useState<"USER" | "ADMIN">(initialRole);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [inviteLink, setInviteLink] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) void designationsService.list().then((response) => setDesignations(response.data ?? [])).catch(() => setDesignations([]));
  }, [isOpen]);

  if (!isOpen) return null;

  const effectiveRole = defaultRole ?? role;
  const showRoleSelect = defaultRole === undefined;

  const reset = () => {
    setName("");
    setEmail("");
    setDesignation("");
    setRole(initialRole);
    setError("");
    setSuccess("");
    setInviteLink("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess("");
    setInviteLink("");

    const result = inviteMemberSchema.safeParse({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      designation: designation.trim(),
      role: effectiveRole,
    });

    if (!result.success) {
      const errorMsg =
        result.error.issues[0]?.message || MESSAGES.common.validationFailed;
      setError(errorMsg);
      return;
    }

    setIsLoading(true);
    try {
      const response = await membersService.inviteMember({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        designation: designation.trim(),
        role: effectiveRole,
      });
      setSuccess(MESSAGES.users.invitationSentSuccessfully);
       setInviteLink(response.inviteLink ?? "");
      // setInviteLink(
      //   response.inviteLink ? normalizeInviteLink(response.inviteLink) : "",
      // );
      setName("");
      setEmail("");
      setDesignation("");
      setRole(initialRole);
      if (onSuccess) onSuccess();
    } catch (caughtError) {
      setError(getApiErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Invite Member</h2>
            <p className="mt-1 text-sm text-slate-500">
              Send a secure Tasko setup link to the selected user type.
            </p>
          </div>
          <button
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            onClick={handleClose}
            title="Close"
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          {error ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          ) : null}
          {success ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              {success}
            </div>
          ) : null}
          {inviteLink ? (
            <div>
              <label
                className="mb-2 block text-sm font-semibold text-slate-700"
                htmlFor="invite-link"
              >
                Invite link
              </label>
              <input
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none"
                id="invite-link"
                readOnly
                type="text"
                value={inviteLink}
              />
            </div>
          ) : null}

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="invite-name"
            >
              Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                id="invite-name"
                onChange={(event) => setName(event.target.value)}
                placeholder="Employee name"
                type="text"
                value={name}
              />
            </div>
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="invite-email"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                id="invite-email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="employee@tasko.com"
                type="email"
                value={email}
              />
            </div>
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="invite-designation"
            >
              Designation
            </label>
            <div className="relative">
              <BriefcaseBusiness className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none" id="invite-designation" onChange={(event) => setDesignation(event.target.value)} value={designation}>
                <option value="">Select designation</option>
                {designations.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
              </select>
            </div>
          </div>

          {showRoleSelect ? (
            <div>
              <label
                className="mb-2 block text-sm font-semibold text-slate-700"
                htmlFor="invite-role"
              >
                Role
              </label>
              <select
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                id="invite-role"
                onChange={(event) =>
                  setRole(event.target.value as "USER" | "ADMIN")
                }
                value={role}
              >
                <option value="USER">Employee</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-6 py-5 sm:flex-row sm:justify-end">
          <button
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={handleClose}
            type="button"
          >
            Cancel
          </button>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isLoading}
            onClick={() => void handleSubmit()}
            type="button"
          >
            {isLoading ? "Sending..." : "Send invite"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
