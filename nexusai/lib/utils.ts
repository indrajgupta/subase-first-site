/**
 * Utility helpers for NexusAI
 */

/** Merge class names (lightweight cn helper — no clsx dependency needed) */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Format a date string into a human-readable format */
export function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "Unknown";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
}

/**
 * Returns a friendly label for the auth provider stored in app_metadata.
 * Supabase stores 'email' for email/password and 'google' for Google OAuth.
 */
export function getProviderLabel(provider: string | undefined): string {
  switch (provider) {
    case "google":
      return "Google";
    case "email":
      return "Email & Password";
    default:
      return provider ?? "Unknown";
  }
}
