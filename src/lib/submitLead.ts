import { trackEvent } from "@/lib/analytics";
import { PHONE_PRIMARY } from "@/lib/contact";

export type LeadType = "message" | "testdrive" | "financing" | "tradein" | "carrequest";

/**
 * Send a form to /api/contact. Resolves to null on success, or to an error
 * message to show the visitor — success must only be shown when this is null.
 */
export async function submitLead(type: LeadType, fields: Record<string, string>): Promise<string | null> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, type }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return res.status === 400 && data?.error
        ? data.error
        : `Something went wrong. Please try again or call us at ${PHONE_PRIMARY.display}.`;
    }
  } catch {
    return `Network error. Please check your connection or call us at ${PHONE_PRIMARY.display}.`;
  }
  trackEvent("generate_lead", { form_type: type });
  return null;
}
