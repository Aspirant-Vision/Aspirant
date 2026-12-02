export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-03-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/**
 * Returns true only when a real Sanity Project ID has been configured
 * (excludes empty strings or placeholder values from .env.example).
 */
export function isSanityConfigured(): boolean {
  const normalized = projectId.trim();
  return (
    Boolean(normalized) &&
    normalized !== "your-sanity-project-id" &&
    /^[a-z0-9-]+$/i.test(normalized)
  );
}
