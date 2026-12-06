/**
 * Sends a contact message or waitlist sign-up to the MangByte home app's /api/contact.
 * The portfolio is served at mangbyte.com/portfolio, so "/api/contact" is the home app on the
 * same origin (in development, the home app's dev server forwards /portfolio here).
 * Returns null on success, or a message to show.
 */
export async function sendToInbox(body: {
  kind: "contact" | "waitlist";
  email: string;
  name?: string;
  message?: string;
}): Promise<{ error: string | null; already?: boolean }> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, source: "portfolio" }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string; already?: boolean };
    if (!res.ok) return { error: data.error ?? `Request failed (${res.status})` };
    return { error: null, already: data.already };
  } catch {
    return { error: "network" };
  }
}
