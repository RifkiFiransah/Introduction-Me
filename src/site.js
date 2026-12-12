export const SITE_URL = "https://rifkifiransah.netlify.app";

export function siteBase() {
  if (typeof window === "undefined") return SITE_URL;
  const { hostname, origin } = window.location;
  return hostname === "localhost" || hostname === "127.0.0.1"
    ? origin
    : SITE_URL;
}
