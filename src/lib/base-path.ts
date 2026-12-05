/**
 * The portfolio is served at mangbyte.com/portfolio, next to the other MangByte apps.
 * Next adds this prefix to <Link> and router URLs by itself, but not to files in /public
 * used by next/image, metadata icons, or fetch(): wrap those with `withBase`.
 */
export const BASE_PATH = "/portfolio";
export const withBase = (path: string) => (path.startsWith("/") ? `${BASE_PATH}${path}` : path);
