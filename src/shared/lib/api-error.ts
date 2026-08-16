import axios from "axios";
import { MESSAGES } from "../constants/messages";

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; errors?: string[] }
      | string
      | undefined;
    if (typeof data === "string")
      return data || MESSAGES.common.somethingWentWrong;
    return (
      data?.errors?.join(", ") ||
      data?.message ||
      MESSAGES.common.somethingWentWrong
    );
  }

  return error instanceof Error
    ? error.message
    : MESSAGES.common.somethingWentWrong;
}
