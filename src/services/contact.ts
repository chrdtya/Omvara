import type { ContactPayload, ServiceResult } from "@/types";
import { mock } from "./_client";

/**
 * Submit a project inquiry.
 * Currently simulated (no backend yet). When the API exists, replace with:
 *   await fetch(`${API_BASE_URL}/inquiries`, { method: "POST", body: JSON.stringify(payload) })
 */
export async function submitInquiry(payload: ContactPayload): Promise<ServiceResult> {
  console.log("[submitInquiry]", payload);
  return mock({ success: true, message: "Thank you. Our team will review your project and get back to you." }, 700);
}
