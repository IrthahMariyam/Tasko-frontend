import api, { getApiErrorMessage } from "../api";
import type {
  InviteMemberRequest,
  ForgotPasswordRequest,
  LoginRequest,
  LogoutRequest,
  SetPasswordRequest,
  VerifyInviteRequest,
  VerifyForgotOtpRequest,
  ResetPasswordRequest,
} from "../types/types";

export { getApiErrorMessage };

export const authService = {
  async forgotPassword(data: ForgotPasswordRequest) {
    return (await api.post("/auth/forgot-password", data)).data;
  },
  async resendForgotOtp(data: ForgotPasswordRequest) {
    return (await api.post("/auth/resend-forgot-otp", data)).data;
  },
  async verifyForgotOtp(data: VerifyForgotOtpRequest) {
    return (await api.post("/auth/verify-forgot-otp", data)).data;
  },
  async resetPassword(data: ResetPasswordRequest) {
    return (await api.post("/auth/reset-password", data)).data;
  },
  async Login(data: LoginRequest) {
    const res = await api.post("/auth/login", data);
    return res.data;
  },

  async Logout(data: LogoutRequest) {
    const res = await api.post("/auth/logout", data);
    return res.data;
  },

  async getMe() {
    const res = await api.get("/auth/me");
    return res.data;
  },

  async getAllMembers(){
    const res =await api.get('admin/members')
    return res.data;
  },

  async getMembers(opts: { page?: number; limit?: number; search?: string } = {}){
    const params: any = {};
    if (opts.page) params.page = opts.page;
    if (opts.limit) params.limit = opts.limit;
    if (opts.search) params.search = opts.search;
    const res = await api.get('admin/members', { params });
    return res.data;
  },

  async blockMember(id: string) {
    const res = await api.put(`/admin/members/${id}/block`);
    return res.data;
  },

  async unblockMember(id: string) {
    const res = await api.put(`/admin/members/${id}/unblock`);
    return res.data;
  },

  async inviteMember(data: InviteMemberRequest) {
    const res = await api.post("/admin/members/invite", data);
    return res.data;
  },

  async verifyInvite(data: VerifyInviteRequest) {
    const res = await api.post("/admin/verify-members", data);
    return res.data;
  },

  async setPassword(data: SetPasswordRequest) {
    const res = await api.post("/auth/set-password", data);
    return res.data;
  },
  
  

};
