import { useEffect, useState } from "react";
import { authService } from "../services/authService";
import { UserAuth, type AuthState } from "../store/store";

export function useGetMe() {
  const login = UserAuth((state: AuthState) => state.login);
  const logout = UserAuth((state: AuthState) => state.logout);
  const [isLoading, setIsLoading] = useState(() => Boolean(localStorage.getItem("access_token")));
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) return;

    authService
      .getMe()
      .then((data) => {
        login(data.user, token);
      })
      .catch(() => {
        logout();
        setError("Session expired");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [login, logout]);

  return { error, isLoading };
}
