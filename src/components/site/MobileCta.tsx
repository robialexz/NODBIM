import { useLocation } from "@tanstack/react-router";
import {
  hasWhatsapp,
  whatsappLink,
  defaultWhatsappMessage,
  defaultWhatsappMessageEn,
  quoteContextForPath,
} from "@/lib/site-config";
import { useLocale } from "@/lib/i18n";
import { trackConversion } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export function MobileCta() {
  const en = useLocale() === "en";
  const message =
    quoteContextForPath(useLocation().pathname)?.whatsappMessage ??
    (en ? defaultWhatsappMessageEn : defaultWhatsappMessage);
  if (!hasWhatsapp) return null;
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={en ? "Chat on WhatsApp" : "Scrie pe WhatsApp"}
      onClick={() => trackConversion("whatsapp_click", { source: "mobile_cta" })}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#146c43] text-white shadow-lg hover:bg-[#105535] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
