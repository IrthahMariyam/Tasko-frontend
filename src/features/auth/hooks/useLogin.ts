import { useState } from "react";
import { authService } from "../../../shared/api/auth.service";
import { getApiErrorMessage } from "../../../shared/lib/api-error";
import { UserAuth, type AuthState } from "../stores/authStore";
import type { LoginRequest } from "../../../entities/user/model/types";

export function useLogin() {
  const loginStore = UserAuth((state: AuthState) => state.login);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (data: LoginRequest) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await authService.login(data);

      const payload = response.data ?? response;
      const token: string = payload.accessToken ?? payload.token ?? "";
      const userPayload = payload.user ?? {};

      const user = {
        id: userPayload.id ?? "",
        name: userPayload.name ?? data.email.split("@")[0],
        email: userPayload.email ?? data.email,
        role: userPayload.role ?? "",
        status: userPayload.status ?? "ACTIVE",
        designation: userPayload.designation ?? "",
        joiningDate: userPayload.joiningDate ?? "",
        profileImage: userPayload.profileImage ?? "",
      };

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
