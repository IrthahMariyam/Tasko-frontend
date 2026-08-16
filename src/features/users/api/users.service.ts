import api from "../../../shared/api/http";
import type { InviteMemberRequest } from "../../../entities/user/model/types";

export type Member = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
};

export type MemberQuery = { page?: number; limit?: number; search?: string };

export const membersService = {
  async getMembers(params: MemberQuery = {}) {
    return (await api.get("/admin/members", { params })).data;
  },
  async blockMember(id: string) {
    return (await api.patch(`/admin/members/${id}/block`)).data;
  },
  async unblockMember(id: string) {
    return (await api.patch(`/admin/members/${id}/unblock`)).data;
  },
  async inviteMember(data: InviteMemberRequest) {
    return (await api.post("/admin/members/invite", data)).data;
  },
};
