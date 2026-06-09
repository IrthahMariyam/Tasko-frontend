import { useState } from "react";
import { authService, getApiErrorMessage } from "../services/authService";
import type { RegisterRequest } from "../types/types";

export function useRegister() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const register = async (data: RegisterRequest) => {
    setIsLoading(true);
    setError("");

    try {
      return await authService.Register(data);
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      setError(message);
      throw caughtError;
    } finally {
      setIsLoading(false);
    }
  };

  return { error, isLoading, register };
}
