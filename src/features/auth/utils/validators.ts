import { z } from "zod";
import { MESSAGES } from "../../../shared/constants/messages";

// Login validation
export const loginSchema = z.object({
  email: z.string().email(MESSAGES.validation.invalidEmailAddress),
  password: z.string().min(1, MESSAGES.validation.passwordRequired),
});

export type LoginInput = z.infer<typeof loginSchema>;

// Forgot Password validation
export const forgotPasswordSchema = z.object({
  email: z.string().email(MESSAGES.validation.invalidEmailAddress),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

// Verify OTP validation
export const verifyOtpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, MESSAGES.validation.otpMustBeSixDigits),
});

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

// Reset Password validation
export const resetPasswordSchema = z.object({
  newPassword: z.string().min(8, MESSAGES.validation.passwordMustBeAtLeastEightCharacters),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: MESSAGES.validation.passwordsDoNotMatch,
  path: ["confirmPassword"],
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

// Set Password (Accept Invite) validation
export const setPasswordSchema = z.object({
  password: z.string()
    .min(8, MESSAGES.validation.passwordMustBeAtLeastEightCharacters)
    .regex(/[A-Z]/, MESSAGES.validation.passwordMustIncludeUppercase)
    .regex(/\d/, MESSAGES.validation.passwordMustIncludeNumber),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: MESSAGES.validation.passwordsDoNotMatch,
  path: ["confirmPassword"],
});

export type SetPasswordInput = z.infer<typeof setPasswordSchema>;

// Invite Member validation
export const inviteMemberSchema = z.object({
  name: z.string().min(1, MESSAGES.validation.nameRequired).min(2, MESSAGES.validation.nameMustBeAtLeastTwoCharacters),
  email: z.string().email(MESSAGES.validation.invalidEmailAddress),
  role: z.enum(["USER", "ADMIN"], { message: MESSAGES.validation.invalidRole }),
});

export type InviteMemberInput = z.infer<typeof inviteMemberSchema>;

// Utility function to get field error
type FieldError = { message?: string } | string[] | undefined;

export const getFieldError = (fieldName: string, errors: Record<string, FieldError>): string => {
  const error = errors[fieldName];
  return Array.isArray(error) ? error[0] || "" : error?.message || "";
};
