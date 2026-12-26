import type { ContactPayload } from "@/lib/contact";

export async function forwardToFollowUpBoss(payload: ContactPayload): Promise<boolean> {
  // Public hosting cannot carry team secrets. Keep the contact form working
  // without a Follow Up Boss key; forwarding can be restored later with a
  // personal secret that does not block Public review.
  void payload;
  return false;
}
