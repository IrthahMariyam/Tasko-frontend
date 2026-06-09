import { useState } from "react";
import { authService, getApiErrorMessage } from "../services/authService";
import { UserAuth, type AuthState } from "../store/store";
import type { LoginRequest } from "../types/types";

export function useLogin() {
  const loginStore = UserAuth((state: AuthState) => state.login);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (data: LoginRequest) => {
    setIsLoading(true);
    setError("");

    try {
      // authService.Login returns res.data which is:
      // { success: true, data: { message, accessToken, user: { id, name, email, role } } }
      const response = await authService.Login(data);

      const payload = response.data ?? response;
      const token: string = payload.accessToken ?? payload.token ?? "";
      const userPayload = payload.user ?? {};

      const user = {
        id: userPayload.id ?? "",
        name: userPayload.name ?? data.email.split("@")[0],
        email: userPayload.email ?? data.email,
        role: userPayload.role ?? "",
      };

      localStorage.setItem("access_token", token);
      loginStore(user, token);

      return user;
    } catch (caughtError) {
      const message = getApiErrorMessage(caughtError);
      setError(message);
      throw caughtError;
    } finally {
      setIsLoading(false);
    }
  };

  return { error, isLoading, login };
}
