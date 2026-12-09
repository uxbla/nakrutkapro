import type { AppUser } from "@/lib/auth/use-current-user";
import type { Hint } from "@/lib/nakrutka/types";

export function hintFrom(user: AppUser | null | undefined): Hint {
  return {
    displayName: user?.displayName ?? "",
    email: user?.primaryEmail ?? "",
  };
}

export function errorText(err: unknown): string {
  if (err instanceof Error && err.message) {
    if (err.message === "Unauthorized") return "Sign in to continue.";
    return err.message;
  }
  return "Something went wrong. Try again.";
}

// The document language follows the chosen app language, so numbers and dates match it.
function currentLocale(): string {
  if (typeof document === "undefined") return "en";
  return document.documentElement.lang || "en";
}

export function formatCoins(n: number): string {
  return new Intl.NumberFormat(currentLocale()).format(Math.trunc(n));
}

export function formatWhen(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat(currentLocale(), {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

export function pingWallet() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("nakrutka:refresh"));
}
