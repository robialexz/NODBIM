import { demoSheets, sheetDetail, sheetFull, type SheetCode } from "@/lib/demo-sheets";
import type { Locale } from "@/lib/i18n";

/** Decupaje din planșele demonstrative; fiecare deschide planșa întreagă. */
export function SheetGallery({ locale, codes }: { locale: Locale; codes: readonly SheetCode[] }) {
  const open = locale === "ro" ? "Deschide planșa" : "Open the sheet";
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {demoSheets
        .filter((sheet) => codes.includes(sheet.code))
        .map((sheet) => {
          const text = sheet[locale];
          return (
            <li key={sheet.code} className="min-w-0">
              <a
                href={sheetFull(sheet.code, locale)}
                target="_blank"
                rel="noreferrer"
                className="group block"
                aria-label={`${open} ${sheet.code.toUpperCase()}: ${text.title}`}
              >
                <span className="block overflow-hidden border border-border-strong bg-white transition-colors group-hover:border-primary">
                  <img
                    {...sheetDetail(sheet.code, locale)}
                    alt={text.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl font-semibold group-hover:text-primary">
                    {text.title}
                  </span>
                  <span className="shrink-0 text-sm font-medium text-primary underline underline-offset-4">
                    {sheet.code.toUpperCase()} ↗
                  </span>
                </span>
              </a>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text.note}</p>
            </li>
          );
        })}
    </ul>
  );
}
