import axios from "axios";

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string; errors?: string[] } | string | undefined;
    if (typeof data === "string") return data || "Something went wrong";
    return data?.errors?.join(", ") || data?.message || "Something went wrong";
  }

  return error instanceof Error ? error.message : "Something went wrong";
}
