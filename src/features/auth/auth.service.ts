import api from "../../shared/api/http";
import { getApiErrorMessage } from "../../shared/lib/api-error";
import type {
  ForgotPasswordRequest,
  LoginRequest,
  LogoutRequest,
  SetPasswordRequest,
  VerifyInviteRequest,
  VerifyForgotOtpRequest,
  ResetPasswordRequest,
} from "../../entities/user/model/types";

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
  async login(data: LoginRequest) {
    const res = await api.post("/auth/login", data);
    return res.data;
  },

  async logout(data: LogoutRequest) {
    const res = await api.post("/auth/logout", data);
    return res.data;
  },

  async getMe() {
    const res = await api.get("/auth/me");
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
