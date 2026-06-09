export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role?: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type ResendOtpRequest = {
  token: string;
};

export type VerifyOtpRequest = {
  token: string;
  otp: string;
};

export type VerifyForgotOtpRequest={
   email: string;
   otp: string;
};

export type ResetPasswordRequest = {
  email: string;
  newPassword: string;
  confirmPassword: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type LogoutRequest = {
  refreshToken?: string;
};

export type InviteMemberRequest = {
  name: string;
  email: string;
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
