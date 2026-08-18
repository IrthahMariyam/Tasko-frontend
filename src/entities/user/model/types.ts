export type UserRole = "SUPER_ADMIN" | "ADMIN" | "USER";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role?: UserRole;
  status?: "ACTIVE" | "BLOCKED";
  designation?: string;
  joiningDate?: string;
  profileImage?: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LogoutRequest = {
  refreshToken?: string;
};

export type ForgotPasswordRequest = { email: string };
export type VerifyForgotOtpRequest = { email: string; otp: string };
export type ResetPasswordRequest = {
  email: string;
  newPassword: string;
  confirmPassword: string;
};

export type InviteMemberRequest = {
  name: string;
  email: string;
  designation: string;
  role: "USER" | "ADMIN";
};

export type VerifyInviteRequest = {
  token: string;
};

export type SetPasswordRequest = {
  token: string;
  password: string;
  confirmPassword: string;
};
