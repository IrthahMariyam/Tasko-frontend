import { create } from "zustand";
import type { AuthUser } from "../../../entities/user/model/types";

const storedUser = localStorage.getItem("auth_user");
const storedToken = localStorage.getItem("access_token");

export type AuthState = {
  user: AuthUser | null;
  token: string | null;
  login: (user: AuthUser, token: string) => void;
  logout: () => void;
};

export const UserAuth = create<AuthState>((set) => ({
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken,
  login: (user: AuthUser, token: string) => {
    localStorage.setItem("auth_user", JSON.stringify(user));
    localStorage.setItem("access_token", token);
    set({ user, token });
  },
  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("auth_user");
    set({ user: null, token: null });
  },
}));

