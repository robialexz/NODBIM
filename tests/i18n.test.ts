import { describe, expect, test } from "bun:test";

import {
  alternatePath,
  enHomePath,
  enRootPath,
  hasLanguagePair,
  hreflangLinks,
  localeForPath,
} from "../src/lib/i18n";
import { redirectPathUrl } from "../src/server";

describe("limba paginii", () => {
  test("engleza doar sub /en", () => {
    expect(localeForPath("/en/revit-mep-outsourcing")).toBe("en");
    expect(localeForPath("/en")).toBe("en");
    expect(localeForPath("/revit-mep")).toBe("ro");
    expect(localeForPath("/english")).toBe("ro");
  });

  test("comutatorul duce la pagina echivalentă sau la cea mai apropiată pagină disponibilă", () => {
    expect(alternatePath("/", "en")).toBe(enRootPath);
    expect(alternatePath(enRootPath, "ro")).toBe("/");
    expect(hasLanguagePair("/")).toBe(true);
    expect(hasLanguagePair(enRootPath)).toBe(true);
    expect(alternatePath("/revit-mep", "en")).toBe("/en/revit-mep-outsourcing");
    expect(alternatePath("/en/revit-mep-outsourcing/", "ro")).toBe("/revit-mep");
    expect(alternatePath("/hvac", "en")).toBe("/en/revit-mep-outsourcing");
    expect(alternatePath("/hvac", "ro")).toBe("/hvac");
    expect(alternatePath("/politica-cookies", "en")).toBe("/en/cookies");
    expect(alternatePath("/autocad-dwg", "en")).toBe("/en/autocad-drafting");
    expect(alternatePath("/en/about", "ro")).toBe("/despre");
    expect(alternatePath("/portofoliu", "en")).toBe("/en/portfolio");
    expect(alternatePath("/en/portfolio", "ro")).toBe("/portofoliu");
    expect(alternatePath("/en/privacy", "ro")).toBe("/politica-de-confidentialitate");
    expect(alternatePath("/pdf-in-dwg", "en")).toBe("/en/autocad-drafting");
    expect(alternatePath("/instalatii-sanitare", "en")).toBe("/en/revit-mep-outsourcing");
    expect(alternatePath("/instalatii-stingere-incendiu", "en")).toBe("/en/revit-mep-outsourcing");
    expect(alternatePath("/blog/no-en-translation", "en")).toBe("/en/blog");
    expect(alternatePath("/en/blog/no-ro-translation", "ro")).toBe("/blog");
    expect(alternatePath("/en/not-translated", "ro")).toBe("/");
    expect(hasLanguagePair("/en/about")).toBe(true);
    expect(hasLanguagePair("/portofoliu")).toBe(true);
    expect(hasLanguagePair("/en/portfolio")).toBe(true);
    expect(hasLanguagePair("/instalatii-sanitare")).toBe(false);
    expect(hreflangLinks("/pdf-in-dwg")).toEqual([]);
  });

  test("jurnalul și articolele traduse au perechi RO/EN complete", () => {
    const pairs = [
      ["/blog", "/en/blog"],
      ["/blog/cat-costa-o-plansa-de-instalatii", "/en/blog/mep-drawing-pricing"],
      ["/blog/ce-fisiere-trimiti-pentru-modelare-mep", "/en/blog/files-for-revit-mep-quotation"],
      ["/blog/cum-verifici-un-model-revit-primit", "/en/blog/revit-mep-model-handover-checklist"],
    ] as const;

    for (const [ro, en] of pairs) {
      expect(alternatePath(ro, "en")).toBe(en);
      expect(alternatePath(`${en}/`, "ro")).toBe(ro);

      const hreflang = hreflangLinks(ro);
      expect(hreflang).toEqual(hreflangLinks(en));
      expect(hreflang.map((link) => link.hrefLang)).toEqual(["ro", "en", "x-default"]);
      expect(hreflang.map((link) => link.href)).toEqual([
        `https://nodbim.com${ro}`,
        `https://nodbim.com${en}`,
        `https://nodbim.com${en}`,
      ]);
    }
  });

  test("/en este homepage englez; vechile pagini EN își păstrează URL-urile", () => {
    expect(redirectPathUrl("https://nodbim.com/en")).toBeUndefined();
    expect(redirectPathUrl("https://nodbim.com/en/?a=1")).toBe("https://nodbim.com/en?a=1");
    expect(redirectPathUrl(`https://nodbim.com${enHomePath}`)).toBeUndefined();
  });

  test("hreflang reciproc doar pentru perechi, cu x-default", () => {
    const roHome = hreflangLinks("/");
    expect(roHome).toEqual(hreflangLinks(enRootPath));
    expect(roHome.map((link) => link.hrefLang)).toEqual(["ro", "en", "x-default"]);
    expect(roHome[1]?.href).toBe("https://nodbim.com/en");
    const ro = hreflangLinks("/revit-mep");
    const en = hreflangLinks("/en/revit-mep-outsourcing");
    expect(ro).toEqual(en);
    expect(ro.map((l) => l.hrefLang)).toEqual(["ro", "en", "x-default"]);
    expect(ro[0]?.href).toBe("https://nodbim.com/revit-mep");
    expect(ro[1]?.href).toBe("https://nodbim.com/en/revit-mep-outsourcing");
    expect(hreflangLinks("/hvac")).toEqual([]);
    expect(hreflangLinks("/portofoliu")).toEqual(hreflangLinks("/en/portfolio"));
  });
});
