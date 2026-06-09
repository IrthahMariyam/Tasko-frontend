import { useState } from "react";
import { authService, getApiErrorMessage } from "../services/authService";
import type { ResendOtpRequest } from "../types/types";

export function useResendotp() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const resendOtp = async (data: ResendOtpRequest) => {
    setIsLoading(true);
    setError("");

    try {
      return await authService.ResendOtp(data);
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      setError(message);
      throw caughtError;
    } finally {
      setIsLoading(false);
    }
  };

  return { error, isLoading, resendOtp };
}
