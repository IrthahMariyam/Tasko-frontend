import api from "./http";
import { getApiErrorMessage } from "../lib/api-error";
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
    return (await api.post("/auth/login", data)).data;
  },
  async logout(data: LogoutRequest) {
    return (await api.post("/auth/logout", data)).data;
  },
  async getMe() {
    return (await api.get("/auth/me")).data;
  },
  async updateProfileImage(profileImage: string) {
    return (await api.patch("/auth/profile/image", { profileImage })).data;
  },
  async verifyInvite(data: VerifyInviteRequest) {
    return (await api.post("/admin/verify-members", data)).data;
  },
  async setPassword(data: SetPasswordRequest) {
    return (await api.post("/auth/set-password", data)).data;
  },
};
