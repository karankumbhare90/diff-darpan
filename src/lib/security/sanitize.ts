/**
 * Validates that a callbackUrl is a safe relative path (prevents open-redirect & javascript: XSS).
 */
export function getSafeCallbackUrl(
  rawUrl: string | undefined | null,
  fallback: string = "/dashboard"
): string {
  if (!rawUrl) return fallback;
  const trimmed = rawUrl.trim();

  // Must start with a single "/" and not "//" (protocol-relative) or "/\"
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return fallback;
  }

  return trimmed;
}

/**
 * Strips control characters and angle brackets from untrusted display strings.
 */
export function sanitizeText(input: string, maxLength: number = 200): string {
  return input
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .trim()
    .slice(0, maxLength);
}
