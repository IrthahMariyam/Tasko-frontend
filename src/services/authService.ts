import api, { getApiErrorMessage } from "../api";
import type {
  ForgotPasswordRequest,
  InviteMemberRequest,
  LoginRequest,
  LogoutRequest,
  RegisterRequest,
  ResendOtpRequest,
  ResetPasswordRequest,
  SetPasswordRequest,
  VerifyInviteRequest,
  VerifyForgotOtpRequest,
  VerifyOtpRequest,
} from "../types/types";

export { getApiErrorMessage };

export const authService = {
  async Register(data: RegisterRequest) {
    const res = await api.post("/auth/admin/register", {
      name: data.name,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
    });

    return res.data;
  },

  async verifyOtp(data: VerifyOtpRequest) {
    const res = await api.post("/auth/verify-otp", {
      email: data.token,
      otp: data.otp,
    });

    return res.data;
  },
  async verifyForgotOtp(data: VerifyForgotOtpRequest) {
  const res = await api.post("/auth/verify-forgot-otp", data);

 return res.data;
},

  async Login(data: LoginRequest) {
    const res = await api.post("/auth/login", data);
    return res.data;
  },

  async ResendOtp(data: ResendOtpRequest) {
    const res = await api.post("/auth/resend-otp", {
      email: data.token,
    });

    return res.data;
  },

  async ResetPassword(data: ResetPasswordRequest) {
    const res = await api.post("/auth/reset-password", data);
    return res.data;
  },

  async ForgotPassword(data: ForgotPasswordRequest) {
    const res = await api.post("/auth/forgot-password", data);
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
