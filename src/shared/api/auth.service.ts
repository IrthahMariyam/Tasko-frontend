import api from "./http";
import { getApiErrorMessage } from "../lib/api-error";
import type {
  ForgotPasswordRequest,
  LoginRequest,
  LogoutRequest,
  SetPasswordRequest,
  VerifyInviteRequest,
  VerifyOtpRequest,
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
  async verifyOtp(data: VerifyOtpRequest) {
    return (await api.post("/auth/verify-otp", data)).data;
  },
  async sendChangePasswordOtp() {
    return (await api.post("/auth/change-password/send-otp")).data;
  },
  async verifyChangePasswordOtp(otp: string) {
    return (await api.post("/auth/change-password/verify-otp", { otp })).data;
  },
  async resetChangePassword(data: Omit<ResetPasswordRequest, "email">) {
    return (await api.post("/auth/change-password/reset", data)).data;
  },  async resetPassword(data: ResetPasswordRequest) {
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
  async changePassword(data: { currentPassword: string; newPassword: string; confirmPassword: string }) {
    return (await api.patch("/auth/profile/password", data)).data;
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
