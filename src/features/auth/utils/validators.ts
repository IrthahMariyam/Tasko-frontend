import { z } from "zod";
import { MESSAGES } from "../../../shared/constants/messages";

export const userRoleSchema = z.enum(["SUPER_ADMIN", "ADMIN", "USER"]);
export const userProfileSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  email: z.email(MESSAGES.validation.invalidEmailAddress),
  role: userRoleSchema.optional(),
  status: z.enum(["ACTIVE", "BLOCKED"]).optional(),
  designation: z.string().default(""),
  joiningDate: z.string().optional(),
  profileImage: z.string().optional().nullable(),
});

export const authUserResponseSchema = userProfileSchema;

export const authResponseSchema = z.object({
  success: z.boolean().optional(),
  message: z.string().optional(),
  data: z
    .object({
      accessToken: z.string().optional(),
      role: z.string().optional(),
      user: userProfileSchema.optional(),
    })
    .optional(),
});

export const membersListResponseSchema = z.object({
  success: z.boolean().optional(),
  data: z.array(userProfileSchema),
  meta: z
    .object({
      total: z.number(),
      page: z.number(),
      limit: z.number(),
    })
    .optional(),
});

// Login validation
export const loginSchema = z.object({
  email: z.email(MESSAGES.validation.invalidEmailAddress),
  password: z.string().min(8, MESSAGES.validation.passwordRequired),
});

export type LoginInput = z.infer<typeof loginSchema>;

// Forgot Password validation
export const forgotPasswordSchema = z.object({
  email: z.email(MESSAGES.validation.invalidEmailAddress),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

// Verify OTP validation
export const verifyOtpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, MESSAGES.validation.otpMustBeSixDigits),
});

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

// Reset Password validation
export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, MESSAGES.validation.passwordMustBeAtLeastEightCharacters),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: MESSAGES.validation.passwordsDoNotMatch,
    path: ["confirmPassword"],
  });

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

// Set Password (Accept Invite) validation
export const setPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, MESSAGES.validation.passwordMustBeAtLeastEightCharacters)
      .regex(/[A-Z]/, MESSAGES.validation.passwordMustIncludeUppercase)
      .regex(/\d/, MESSAGES.validation.passwordMustIncludeNumber),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: MESSAGES.validation.passwordsDoNotMatch,
    path: ["confirmPassword"],
  });

export type SetPasswordInput = z.infer<typeof setPasswordSchema>;

// Invite Member validation
export const inviteMemberSchema = z.object({
  name: z
    .string()
    .min(1, MESSAGES.validation.nameRequired)
    .min(2, MESSAGES.validation.nameMustBeAtLeastTwoCharacters),
  email: z.email(MESSAGES.validation.invalidEmailAddress),
  designation: z.string().min(1, "Designation is required"),
  role: z.enum(["USER", "ADMIN"], { message: MESSAGES.validation.invalidRole }),
});

export type InviteMemberInput = z.infer<typeof inviteMemberSchema>;

// Utility function to get field error
type FieldError = { message?: string } | string[] | undefined;

export const getFieldError = (
  fieldName: string,
  errors: Record<string, FieldError>,
): string => {
  const error = errors[fieldName];
  return Array.isArray(error) ? error[0] || "" : error?.message || "";
};
