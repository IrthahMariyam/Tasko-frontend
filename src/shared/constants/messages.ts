export const MESSAGES = {
  common: {
    somethingWentWrong: "Something went wrong",
    validationFailed: "Validation failed",
  },
  auth: {
    inviteTokenMissing: "Invite token is missing",
    otpSentAgain: "OTP sent again",
    passwordResetSuccessful: "Password reset successfully. Please login.",
    passwordSetSuccessful: "Password set successfully. Please login to Tasko.",
  },
  users: {
    invitationSentSuccessfully: "Invitation sent successfully",
  },
  validation: {
    invalidEmailAddress: "Invalid email address",
    invalidRole: "Invalid role",
    nameMustBeAtLeastTwoCharacters: "Name must be at least 2 characters",
    nameRequired: "Name is required",
    otpMustBeSixDigits: "OTP must be 6 digits",
    passwordMustBeAtLeastEightCharacters:
      "Password must be at least 8 characters",
    passwordMustIncludeNumber: "Password must include at least 1 number",
    passwordMustIncludeUppercase:
      "Password must include at least 1 uppercase letter",
    passwordRequired: "Password is required",
    passwordsDoNotMatch: "Passwords do not match",
  },
} as const;
