import api from "./http";
import type { InviteMemberRequest } from "../../entities/user/model/types";

export type Member = {
  id: string;
  name: string;
  email: string;
  role: string;
  designation: string;
  joiningDate?: string;
  profileImage?: string;
  status: string;
};

export type Designation = { id: string; name: string };

export const designationsService = {
  async list() { return (await api.get("/admin/designations")).data; },
  async create(name: string) { return (await api.post("/admin/designations", { name })).data; },
  async update(id: string, name: string) { return (await api.patch(`/admin/designations/${id}`, { name })).data; },
  async remove(id: string) { return (await api.delete(`/admin/designations/${id}`)).data; },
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
  async updateDesignation(id: string, designation: string) {
    return (await api.patch(`/admin/members/${id}/designation`, { designation }))
      .data;
  },
  async inviteMember(data: InviteMemberRequest) {
    return (await api.post("/admin/members/invite", data)).data;
  },
};
