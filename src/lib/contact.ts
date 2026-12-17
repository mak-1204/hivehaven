export const WHATSAPP_NUMBER = "918122994071";
export const DISPLAY_PHONE = "+91 81229 94071";

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello SR Builders (Ambur), I would like to discuss a home construction project.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}
