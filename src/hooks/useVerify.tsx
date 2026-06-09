import { useState } from "react";
import { authService, getApiErrorMessage } from "../services/authService";
import type { VerifyOtpRequest } from "../types/types";

export function useVerify() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const verifyOtp = async (data: VerifyOtpRequest) => {
    setIsLoading(true);
    setError("");

    try {
      return await authService.verifyOtp(data);
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      setError(message);
      throw caughtError;
    } finally {
      setIsLoading(false);
    }
  };

  return { error, isLoading, verifyOtp };
}
