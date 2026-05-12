/** E.164 for tel: links (US) */
export const CONTACT_PHONE_E164 = "+18432593187";

export const CONTACT_EMAIL = "Sebastian.n.wilhelm@gmail.com";

export function contactTelHref() {
  return `tel:${CONTACT_PHONE_E164}`;
}

export function contactMailtoHref(subject: string, body: string) {
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
}
