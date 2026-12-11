// Canonical GA4 data stream for the public YT Agencies site.
// Keeping the destination explicit avoids silent tracking failures when a Vercel
// environment variable is missing, stale, or assigned to another property.
// Never run tracking in preview or local development.
export const GA4_MEASUREMENT_ID = "G-E6X061VCPX";

export function gaId(env: Record<string, string | undefined> = process.env) {
  return env.VERCEL_ENV === "production" ? GA4_MEASUREMENT_ID : null;
}
