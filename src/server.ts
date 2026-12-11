import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { canonicalHostname } from "./lib/site-config";
import {
  agentDescriptorJson,
  isKnownPath,
  markdownResponseForPath,
  notAcceptableMarkdown,
  notFoundMarkdown,
} from "./lib/agent-content";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https://ad.doubleclick.net https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.googletagmanager.com https://pagead2.googlesyndication.com https://google.com https://www.google.ro",
  "frame-src 'self' https://www.googletagmanager.com",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://region1.google-analytics.com https://region1.analytics.google.com https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://www.google.com https://www.googleadservices.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://ad.doubleclick.net https://google.com https://www.google.ro",
].join("; ");

function withSecurityHeaders(response: Response, request: Request): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  headers.set("X-Frame-Options", "DENY");
  // Negociere de conținut: variantele HTML și markdown nu au același cache.
  const vary = (headers.get("Vary") ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  for (const value of ["Accept", "Accept-Encoding"]) {
    if (!vary.some((existing) => existing.toLowerCase() === value.toLowerCase())) {
      vary.push(value);
    }
  }
  headers.set("Vary", vary.join(", "));

  if (import.meta.env.PROD) {
    headers.set("Content-Security-Policy", contentSecurityPolicy);
    if (new URL(request.url).protocol === "https:") {
      headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/**
 * Returnează URL-ul țintă de redirect www→apex (cu path și query păstrate),
 * sau undefined când host-ul nu este varianta www a domeniului canonical.
 * Pură, pentru testare; robustă și în spatele proxy-urilor (folosește
 * antetul Host, nu doar request.url).
 */
export function redirectToApexUrl(
  requestUrl: string,
  hostHeader: string | null,
  canonicalHost: string,
): string | undefined {
  const url = new URL(requestUrl);
  const host = ((hostHeader ?? url.host).split(":")[0] ?? "").toLowerCase();
  if (host !== `www.${canonicalHost}`) return undefined;
  url.hostname = canonicalHost;
  return url.toString();
}

function redirectWwwHost(request: Request): Response | undefined {
  const target = redirectToApexUrl(request.url, request.headers.get("host"), canonicalHostname);
  if (!target) return undefined;
  return new Response(null, {
    status: 301,
    headers: {
      Location: target,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

/**
 * Returnează URL-ul țintă de redirect http→https (cu path și query păstrate),
 * sau undefined când cererea e deja https sau host-ul nu este cel canonical.
 * Pură, pentru testare; robustă și în spatele proxy-urilor (folosește
 * antetul Host, nu doar request.url). Dev-ul local (localhost) nu e atins.
 */
export function redirectToHttpsUrl(
  requestUrl: string,
  hostHeader: string | null,
  canonicalHost: string,
): string | undefined {
  const url = new URL(requestUrl);
  if (url.protocol !== "http:") return undefined;
  const host = ((hostHeader ?? url.host).split(":")[0] ?? "").toLowerCase();
  if (host !== canonicalHost) return undefined;
  url.protocol = "https:";
  return url.toString();
}

function redirectHttpHost(request: Request): Response | undefined {
  const target = redirectToHttpsUrl(request.url, request.headers.get("host"), canonicalHostname);
  if (!target) return undefined;
  return new Response(null, {
    status: 301,
    headers: {
      Location: target,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

/** Pagini eliminate sau fără conținut propriu, redirecționate permanent către cel mai apropiat conținut. */
const removedPaths: Record<string, string> = {
  "/referinte": "/portofoliu",
  "/privacy": "/en/privacy",
  "/about": "/en/about",
  "/modelare-revit": "/revit-mep",
  "/recomandari": "/revit-mep",
  "/cursuri-revit": "/revit-mep",
  "/blog/mentenanta-hvac-excel-sau-cmms": "/blog",
  "/blog/grosimi-linii-autocad-pdf-ctb-stb": "/autocad-dwg",
  "/blog/autocad-2027-1-pdfimport-pdfattach-probleme": "/pdf-in-dwg",
  "/blog/comparatie-revizii-dwg-autocad": "/autocad-dwg",
  "/blog/scara-viewporturilor-autocad-dwg-pdf": "/autocad-dwg",
  "/blog/corectare-atribute-blocuri-autocad-dwg": "/autocad-dwg",
  "/blog/xref-lipsa-autocad-preluare-dwg": "/autocad-dwg",
  "/blog/corecturi-dwg-pdf-redline-layout-predare": "/autocad-dwg",
  "/blog/export-revit-dwg-standard-birou": "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/izolatia-tubulaturii-hvac-revit-mep": "/blog/revit-tubulatura-hvac-grinda-izolatie",
  "/blog/verificare-sisteme-tubulatura-revit-mep": "/blog/revit-tubulatura-hvac-grinda-izolatie",
  "/blog/tubulatura-hvac-revit-mep-vizibilitate-plan":
    "/blog/revit-tubulatura-hvac-grinda-izolatie",
  "/blog/revit-mep-cote-conducte-nivel-offset-panta":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/simboluri-etichete-revit-mep-scara-planse":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/etichete-revit-mep-parametri-model-planse":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/revizii-revit-numere-planse": "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/revizii-revit-mep-observatii-predare-rvt-dwg-pdf":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/liste-cantitati-revit-mep-campuri-filtre-verificare":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/proprietati-revit-mep-blocate-view-template":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/afisare-link-revit-mep-planse": "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/dwg-legat-revit-mep-vizibilitate-straturi":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/faze-modele-revit-legate-mapare-planse-mep":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/predare-revit-mep-ifc-setari-export": "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/revit-2026-5-1-net10-checklist-addin-mep":
    "/blog/revit-mep-model-planse-pdf-dwg-livrabile",
  "/blog/model-ifc-revit-mep-referinta-inainte-de-modelare":
    "/blog/cum-verifici-un-model-revit-primit",
  "/blog/etaje-tip-revit-mep-modelare-repetitiva": "/blog/cum-verifici-un-model-revit-primit",
  "/blog/revit-2027-3-autodesk-assistant-dynamo": "/blog",
  "/blog/spatii-mep-revit-incaperi-arhitectura": "/blog/cum-verifici-un-model-revit-primit",
  "/blog/standarde-proiect-revit-mep-transfer": "/blog/cum-verifici-un-model-revit-primit",
  "/blog/versiune-revit-preluare-model-mep": "/blog/cum-verifici-un-model-revit-primit",
  "/blog/coordonate-linkuri-revit-mep-externalizare": "/blog/cum-verifici-un-model-revit-primit",
  "/blog/predare-model-revit-mep-central-local-copie": "/blog/cum-verifici-un-model-revit-primit",
  "/blog/familii-revit-mep-conectori-echipamente": "/blog/cum-verifici-un-model-revit-primit",
  "/blog/circuit-electric-tablou-revit-mep-checklist": "/instalatii-electrice",
  "/blog/instalatii-centre-de-date": "/blog",
  "/blog/dimensionare-conducte-revit-mep-ipoteze-verificare": "/instalatii-termice",
  "/blog/cat-costa-modelarea-bim-pe-tip-de-cladire": "/blog/cat-costa-o-plansa-de-instalatii",
  "/blog/lod-explicat-practic": "/revit-mep",
  "/blog/revit-vs-autocad-experiment": "/revit-mep",
  "/blog/template-revit-mep-bun": "/blog/cum-verifici-un-model-revit-primit",
};

/**
 * Returnează URL-ul țintă de redirect permanent pentru slash final
 * („/revit-mep/” → „/revit-mep”) sau pentru căile din removedPaths, cu query
 * păstrat; undefined altfel. Pură, pentru testare.
 */
export function redirectPathUrl(requestUrl: string): string | undefined {
  const url = new URL(requestUrl);
  const trimmed = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") || "/" : "/";
  const target = removedPaths[trimmed] ?? trimmed;
  if (target === url.pathname) return undefined;
  url.pathname = target;
  return url.toString();
}

function redirectPath(request: Request): Response | undefined {
  const target = redirectPathUrl(request.url);
  if (!target) return undefined;
  return new Response(null, {
    status: 301,
    headers: {
      Location: target,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

function normalizedCountryCode(country: unknown): string | undefined {
  if (typeof country !== "string") return undefined;
  const normalized = country.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized) || normalized === "XX") return undefined;
  return normalized;
}

/** Reads Cloudflare's country metadata, preferring the Worker request.cf value. */
export function cloudflareCountryCode(request: Request): string | undefined {
  const cf = Reflect.get(request, "cf");
  const cfCountry = typeof cf === "object" && cf !== null ? Reflect.get(cf, "country") : undefined;
  return (
    normalizedCountryCode(cfCountry) ?? normalizedCountryCode(request.headers.get("CF-IPCountry"))
  );
}

/**
 * Builds a temporary English-home redirect for a first, top-level browser visit.
 * Deep links, same-origin home navigation, bots, and unknown countries are left alone.
 */
export function redirectInternationalHomepage(
  request: Request,
  countryCode: unknown,
): string | undefined {
  const url = new URL(request.url);
  const country = normalizedCountryCode(countryCode);
  if (
    url.hostname !== canonicalHostname ||
    url.pathname !== "/" ||
    request.method !== "GET" ||
    !country ||
    country === "RO"
  ) {
    return undefined;
  }

  const accept = request.headers.get("accept") ?? "";
  if (!accept.toLowerCase().includes("text/html")) return undefined;
  if (
    request.headers.get("sec-fetch-mode") !== "navigate" ||
    request.headers.get("sec-fetch-dest") !== "document"
  ) {
    return undefined;
  }

  const userAgent = request.headers.get("user-agent") ?? "";
  if (/(?:bot|crawler|spider|slurp|preview|monitor|headlesschrome)/i.test(userAgent)) {
    return undefined;
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      if (new URL(referer).origin === url.origin) return undefined;
    } catch {
      // Ignore malformed referrers and continue with the country-based first visit.
    }
  }

  url.pathname = "/en";
  // Some returning browsers still cache the former permanent redirect from bare /en.
  if (!url.search) url.searchParams.set("lang", "en");
  return url.toString();
}

function redirectInternationalHomepageRequest(request: Request): Response | undefined {
  const target = redirectInternationalHomepage(request, cloudflareCountryCode(request));
  if (!target) return undefined;
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "private, no-store, max-age=0",
      Vary: "CF-IPCountry",
    },
  });
}

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const redirect =
        redirectWwwHost(request) ??
        redirectHttpHost(request) ??
        redirectPath(request) ??
        redirectInternationalHomepageRequest(request);
      if (redirect) return withSecurityHeaders(redirect, request);

      const path = new URL(request.url).pathname;
      if (path === "/api/sheetcheck/status" && request.method === "GET") {
        const available = Boolean(
          process.env["STRIPE_SECRET_KEY"]?.trim().startsWith("sk_live_") &&
            process.env["SHEETCHECK_HTML"]?.includes("compareLists"),
        );
        return withSecurityHeaders(
          Response.json({ available }, { headers: { "Cache-Control": "no-store" } }),
          request,
        );
      }
      if (path === "/api/sheetcheck/checkout" || path === "/api/sheetcheck/download") {
        const { handleSheetCheck } = await import("./lib/sheetcheck-checkout.server");
        const result = await handleSheetCheck(request);
        return withSecurityHeaders(result ?? new Response(null, { status: 404 }), request);
      }

      // /.well-known/agent.json — calea well-known nu se potrivește prin
      // router (segment cu punct în subdirector), o servim direct.
      if (new URL(request.url).pathname === "/.well-known/agent.json") {
        return withSecurityHeaders(
          new Response(agentDescriptorJson(), {
            headers: {
              "content-type": "application/json; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          }),
          request,
        );
      }

      // Negociere markdown pentru agenți AI (acceptmarkdown.com):
      // la Accept: text/markdown servim varianta markdown a paginii,
      // cu Vary: Accept ca să nu se amestece variantele în cache.
      const accept = request.headers.get("accept") ?? "";
      const wantsMarkdown =
        accept.includes("text/markdown") && !accept.includes("text/markdown;q=0");
      if (wantsMarkdown) {
        const pathname = new URL(request.url).pathname;
        const md = markdownResponseForPath(pathname);
        if (md) return withSecurityHeaders(md, request);
        if (isKnownPath(pathname) && !accept.includes("text/html") && !accept.includes("*/*")) {
          return withSecurityHeaders(notAcceptableMarkdown(pathname), request);
        }
        if (!isKnownPath(pathname)) {
          return withSecurityHeaders(notFoundMarkdown(pathname), request);
        }
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return withSecurityHeaders(normalized, request);
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        request,
      );
    }
  },

  /**
   * Keep-alive zilnic pentru Supabase (free tier): proiectele fără trafic
   * sunt puse pe pauză automat după o săptămână; un ping de activitate
   * previne pauzarea. Cron: zilnic la 07:00 UTC (10:00 RO), via wrangler.jsonc.
   */
  async scheduled(_event: unknown, _env: unknown, _ctx: unknown) {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
    if (!url || !key) {
      console.warn("[keepalive] Supabase env lipsă — ping sărit.");
      return;
    }
    try {
      const res = await fetch(`${url}/rest/v1/leads?select=id&limit=1`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
      });
      console.log("[keepalive] Supabase ping:", res.status);
    } catch (error) {
      console.error("[keepalive] Supabase ping eșuat:", error);
    }
  },
};
