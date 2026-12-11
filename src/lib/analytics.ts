// GA4 measurement ID: production must never silently lose Analytics when Vercel's
// optional NEXT_PUBLIC_GA_ID environment setting is absent. The explicit project
// measurement ID is the canonical fallback. Previews and local builds stay untracked.
export const GA4_MEASUREMENT_ID = "G-E6X061VCPX";

export function gaId(env: Record<string, string | undefined> = process.env) {
  if (env.VERCEL_ENV !== "production") return null;
  const configured = env.NEXT_PUBLIC_GA_ID?.trim();
  // Empty or unset values use the verified project measurement ID. A *different*
  // configured ID takes precedence; invalid nonempty values never fall back silently.
  const id = configured || GA4_MEASUREMENT_ID;
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;
}
