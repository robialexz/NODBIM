import { describe, expect, test } from "bun:test";

import {
  cloudflareCountryCode,
  redirectInternationalHomepage,
  redirectPathUrl,
  redirectToApexUrl,
  redirectToHttpsUrl,
} from "../src/server";
import server from "../src/server";

describe("redirect www → apex", () => {
  const base = "https://www.nodbim.com/revit-mep?utm_source=google&a=1";

  test("redirecționează www.nodbim.com către apex, păstrând path-ul și query-ul", () => {
    expect(redirectToApexUrl(base, "www.nodbim.com", "nodbim.com")).toBe(
      "https://nodbim.com/revit-mep?utm_source=google&a=1",
    );
  });

  test("păstrează path-ul pentru pagini adânci", () => {
    expect(
      redirectToApexUrl("https://www.nodbim.com/portofoliu", "www.nodbim.com", "nodbim.com"),
    ).toBe("https://nodbim.com/portofoliu");
  });

  test("apex-ul nu este redirecționat", () => {
    expect(redirectToApexUrl("https://nodbim.com/", "nodbim.com", "nodbim.com")).toBeUndefined();
  });

  test("host-uri străine nu sunt redirecționate", () => {
    expect(redirectToApexUrl("https://evil.com/", "evil.com", "nodbim.com")).toBeUndefined();
    expect(
      redirectToApexUrl("https://www.evil.com/", "www.evil.com", "nodbim.com"),
    ).toBeUndefined();
  });

  test("host-ul www este detectat case-insensitive", () => {
    expect(redirectToApexUrl("https://www.nodbim.com/", "WWW.NODBIM.COM", "nodbim.com")).toBe(
      "https://nodbim.com/",
    );
  });

  test("portul este păstrat când există", () => {
    expect(
      redirectToApexUrl("http://www.nodbim.com:8787/test", "www.nodbim.com:8787", "nodbim.com"),
    ).toBe("http://nodbim.com:8787/test");
  });

  test("fallback la host-ul URL-ului când antetul Host lipsește", () => {
    expect(redirectToApexUrl(base, null, "nodbim.com")).toBe(
      "https://nodbim.com/revit-mep?utm_source=google&a=1",
    );
  });
});

describe("redirect http → https", () => {
  test("redirecționează http-ul apex către https, păstrând path-ul și query-ul", () => {
    expect(
      redirectToHttpsUrl(
        "http://nodbim.com/revit-mep?utm_source=google&a=1",
        "nodbim.com",
        "nodbim.com",
      ),
    ).toBe("https://nodbim.com/revit-mep?utm_source=google&a=1");
  });

  test("https-ul nu este redirecționat", () => {
    expect(redirectToHttpsUrl("https://nodbim.com/", "nodbim.com", "nodbim.com")).toBeUndefined();
  });

  test("host-ul www este lăsat în seama redirect-ului www→apex", () => {
    expect(
      redirectToHttpsUrl("http://www.nodbim.com/", "www.nodbim.com", "nodbim.com"),
    ).toBeUndefined();
  });

  test("dev-ul local (localhost) nu este atins", () => {
    expect(
      redirectToHttpsUrl("http://localhost:5173/", "localhost:5173", "nodbim.com"),
    ).toBeUndefined();
  });

  test("host-uri străine nu sunt redirecționate", () => {
    expect(redirectToHttpsUrl("http://evil.com/", "evil.com", "nodbim.com")).toBeUndefined();
  });

  test("host-ul canonical este detectat case-insensitive", () => {
    expect(redirectToHttpsUrl("http://NODBIM.com/", "NODBIM.COM", "nodbim.com")).toBe(
      "https://nodbim.com/",
    );
  });
});

describe("redirect permanent pentru căi", () => {
  test("elimină slash-ul final și păstrează query-ul", () => {
    expect(redirectPathUrl("https://nodbim.com/revit-mep/?utm_source=x")).toBe(
      "https://nodbim.com/revit-mep?utm_source=x",
    );
  });

  test("pagina de referințe eliminată duce la portofoliu", () => {
    expect(redirectPathUrl("https://nodbim.com/referinte")).toBe("https://nodbim.com/portofoliu");
    expect(redirectPathUrl("https://nodbim.com/referinte/")).toBe("https://nodbim.com/portofoliu");
  });

  test("shop pages do not redirect to services", () => {
    for (const path of ["/magazin", "/en/shop"]) {
      expect(redirectPathUrl("https://nodbim.com" + path)).toBeUndefined();
    }
  });

  test("paginile eliminate duc la modelarea 3D a instalațiilor", () => {
    for (const path of ["/recomandari", "/cursuri-revit", "/modelare-revit"]) {
      expect(redirectPathUrl(`https://nodbim.com${path}`)).toBe("https://nodbim.com/revit-mep");
    }
    expect(redirectPathUrl("https://nodbim.com/blog/mentenanta-hvac-excel-sau-cmms")).toBe(
      "https://nodbim.com/blog",
    );
  });

  test("articolele comasate duc la articolul sau serviciul cel mai apropiat", () => {
    expect(
      redirectPathUrl("https://nodbim.com/blog/cat-costa-modelarea-bim-pe-tip-de-cladire"),
    ).toBe("https://nodbim.com/blog/cat-costa-o-plansa-de-instalatii");
    expect(redirectPathUrl("https://nodbim.com/blog/xref-lipsa-autocad-preluare-dwg")).toBe(
      "https://nodbim.com/autocad-dwg",
    );
    expect(
      redirectPathUrl("https://nodbim.com/blog/revit-tubulatura-hvac-grinda-izolatie"),
    ).toBeUndefined();
  });

  test("căile canonice nu sunt redirecționate", () => {
    expect(redirectPathUrl("https://nodbim.com/")).toBeUndefined();
    expect(redirectPathUrl("https://nodbim.com/revit-mep")).toBeUndefined();
  });
});

describe("redirect de limbă după țara Cloudflare", () => {
  const browserHeaders = {
    accept: "text/html,application/xhtml+xml",
    "sec-fetch-mode": "navigate",
    "sec-fetch-dest": "document",
    "user-agent": "Mozilla/5.0",
  };

  test("Cloudflare request.cf are prioritate și antetul este fallback", () => {
    const cfRequest = new Request("https://nodbim.com/", {
      headers: { "CF-IPCountry": "US" },
    });
    Object.defineProperty(cfRequest, "cf", { value: { country: " ro " } });
    expect(cloudflareCountryCode(cfRequest)).toBe("RO");
    expect(
      cloudflareCountryCode(
        new Request("https://nodbim.com/", { headers: { "CF-IPCountry": " us " } }),
      ),
    ).toBe("US");
    expect(
      cloudflareCountryCode(
        new Request("https://nodbim.com/", { headers: { "CF-IPCountry": "XX" } }),
      ),
    ).toBeUndefined();
  });

  test("redirijează prima vizită internațională, păstrând query-ul de atribuire", () => {
    const request = new Request("https://nodbim.com/?utm_source=google&gclid=abc", {
      headers: browserHeaders,
    });
    expect(redirectInternationalHomepage(request, "DE")).toBe(
      "https://nodbim.com/en?utm_source=google&gclid=abc",
    );
  });

  test("Worker-ul trimite redirectul geo fără cache și păstrează negocierea Vary", async () => {
    const request = new Request("https://nodbim.com/?utm_campaign=launch", {
      headers: browserHeaders,
    });
    Object.defineProperty(request, "cf", { value: { country: "GB" } });
    const response = await server.fetch(request, {}, {});
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("https://nodbim.com/en?utm_campaign=launch");
    expect(response.headers.get("cache-control")).toBe("private, no-store, max-age=0");
    expect(response.headers.get("vary")).toContain("CF-IPCountry");
    expect(response.headers.get("vary")).toContain("Accept");
    expect(response.headers.get("vary")).toContain("Accept-Encoding");
  });

  test("păstrează pagina română pentru RO și locații necunoscute", () => {
    const request = new Request("https://nodbim.com/", { headers: browserHeaders });
    expect(redirectInternationalHomepage(request, "DE")).toBe("https://nodbim.com/en?lang=en");
    expect(redirectInternationalHomepage(request, "RO")).toBeUndefined();
    expect(redirectInternationalHomepage(request, undefined)).toBeUndefined();
    expect(redirectInternationalHomepage(request, "XX")).toBeUndefined();
  });

  test("nu redirecționează pagini profunde, /en sau host-uri de preview", () => {
    expect(
      redirectInternationalHomepage(
        new Request("https://nodbim.com/revit-mep", { headers: browserHeaders }),
        "DE",
      ),
    ).toBeUndefined();
    expect(
      redirectInternationalHomepage(
        new Request("https://nodbim.com/en", { headers: browserHeaders }),
        "DE",
      ),
    ).toBeUndefined();
    expect(
      redirectInternationalHomepage(
        new Request("https://preview.example.com/", { headers: browserHeaders }),
        "DE",
      ),
    ).toBeUndefined();
  });

  test("lasă navigarea Home internă, boții și cererile care nu sunt documente fără redirect", () => {
    const internalHome = new Request("https://nodbim.com/?utm_source=menu", {
      headers: { ...browserHeaders, referer: "https://nodbim.com/en/about" },
    });
    expect(redirectInternationalHomepage(internalHome, "DE")).toBeUndefined();

    const crawler = new Request("https://nodbim.com/", {
      headers: { ...browserHeaders, "user-agent": "Googlebot/2.1" },
    });
    expect(redirectInternationalHomepage(crawler, "DE")).toBeUndefined();

    const fetch = new Request("https://nodbim.com/", {
      headers: { ...browserHeaders, "sec-fetch-mode": "cors" },
    });
    expect(redirectInternationalHomepage(fetch, "DE")).toBeUndefined();
  });
});
