import { z } from "zod";

const checkoutInput = z.object({ locale: z.enum(["ro", "en"]) }).strict();
const downloadInput = z
  .object({ sessionId: z.string().regex(/^cs_(live|test)_[a-zA-Z0-9]{10,180}$/) })
  .strict();
const payment = z.object({
  id: z.string(),
  status: z.literal("complete"),
  payment_status: z.literal("paid"),
  mode: z.literal("payment"),
  livemode: z.boolean(),
  currency: z.literal("eur"),
  amount_total: z.literal(1900),
  metadata: z.object({ product: z.literal("nodbim-sheetcheck-v1") }),
});

function error(status: number) {
  return Response.json(
    { error: "unavailable" },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function handleSheetCheck(request: Request): Promise<Response> {
  const { pathname, origin, hostname } = new URL(request.url);
  if (request.method !== "POST") return error(405);
  if (request.headers.get("origin") !== origin) return error(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return error(415);
  if (Number(request.headers.get("content-length")) > 1024) return error(413);
  const key = process.env["STRIPE_SECRET_KEY"]?.trim();
  const file = process.env["SHEETCHECK_HTML"];
  const live = hostname === "nodbim.com" && origin === "https://nodbim.com";
  if (!live && hostname !== "localhost" && hostname !== "127.0.0.1") return error(403);
  if (!key?.startsWith(live ? "sk_live_" : "sk_test_") || !file?.includes("compareLists")) {
    return error(503);
  }
  const input: unknown = await request.json().catch(() => null);
  const endpoint = "https://api.stripe.com/v1/checkout/sessions";
  const headers = { Authorization: "Bearer " + key };
  try {
    if (pathname === "/api/sheetcheck/checkout") {
      const parsed = checkoutInput.safeParse(input);
      if (!parsed.success) return error(400);
      const en = parsed.data.locale === "en";
      const back = origin + (en ? "/en/shop" : "/magazin");
      const body = new URLSearchParams({
        mode: "payment",
        "payment_method_types[0]": "card",
        "metadata[product]": "nodbim-sheetcheck-v1",
        "line_items[0][price_data][currency]": "eur",
        "line_items[0][price_data][unit_amount]": "1900",
        "line_items[0][price_data][product_data][name]": "NOD BIM SheetCheck",
        "line_items[0][price_data][product_data][description]": en
          ? "Offline HTML file. Romanian interface. Return here after paying to download."
          : "Fișier HTML offline în limba română. Revino după plată pentru descărcare.",
        "line_items[0][quantity]": "1",
        success_url: back + "#sheetcheck-session={CHECKOUT_SESSION_ID}",
        cancel_url: back,
        locale: parsed.data.locale,
      });
      const response = await fetch(endpoint, { method: "POST", headers, body, redirect: "error" });
      if (!response.ok) return error(502);
      const session = z
        .object({ url: z.string().url(), livemode: z.boolean() })
        .parse(await response.json());
      if (
        session.livemode !== live ||
        new URL(session.url).origin !== "https://checkout.stripe.com"
      )
        return error(502);
      return Response.json(
        { checkoutUrl: session.url },
        { headers: { "Cache-Control": "no-store" } },
      );
    }
    if (pathname !== "/api/sheetcheck/download") return error(404);
    const parsed = downloadInput.safeParse(input);
    if (!parsed.success) return error(400);
    const { sessionId } = parsed.data;
    const response = await fetch(endpoint + "/" + sessionId, { headers, redirect: "error" });
    if (!response.ok) return error(403);
    const verified = payment.safeParse(await response.json());
    if (!verified.success || verified.data.id !== sessionId || verified.data.livemode !== live)
      return error(403);
    return new Response(file, {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": 'attachment; filename="SheetCheck.html"',
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return error(502);
  }
}
