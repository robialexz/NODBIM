import { expect, test, spyOn } from "bun:test";
import { handleSheetCheck } from "../src/lib/sheetcheck-checkout.server";

test("SheetCheck requires an exact paid session and rejects client prices", async () => {
  const priorKey = process.env.STRIPE_SECRET_KEY;
  const priorFile = process.env.SHEETCHECK_HTML;
  const origin = "http://localhost:3000";
  const request = (path: string, input: Record<string, unknown>) =>
    new Request(origin + "/api/sheetcheck/" + path, {
      method: "POST",
      headers: { origin, "content-type": "application/json" },
      body: JSON.stringify(input),
    });
  const sessionId = "cs_test_abcdefghijklmnop";
  const paid = {
    id: sessionId,
    status: "complete",
    payment_status: "paid",
    livemode: false,
    amount_total: 1900,
    currency: "eur",
    mode: "payment",
    metadata: { product: "nodbim-sheetcheck-v1" },
  };
  const stripe = spyOn(globalThis, "fetch").mockRejectedValue(new Error("Unexpected request"));
  try {
    delete process.env.STRIPE_SECRET_KEY;
    expect((await handleSheetCheck(request("checkout", { locale: "ro" }))).status).toBe(503);
    process.env.STRIPE_SECRET_KEY = "sk_test_example";
    process.env.SHEETCHECK_HTML = "<html>compareLists</html>";
    expect((await handleSheetCheck(request("checkout", { locale: "en", price: 1 }))).status).toBe(
      400,
    );
    expect(stripe).not.toHaveBeenCalled();
    stripe.mockResolvedValueOnce(
      Response.json({ livemode: false, url: "https://checkout.stripe.com/c/pay/test" }),
    );
    expect((await handleSheetCheck(request("checkout", { locale: "en" }))).status).toBe(200);
    for (const change of [
      { payment_status: "unpaid" },
      { amount_total: 1 },
      { currency: "usd" },
      { metadata: {} },
      { livemode: true },
      { id: "different" },
    ]) {
      stripe.mockResolvedValueOnce(Response.json({ ...paid, ...change }));
      expect((await handleSheetCheck(request("download", { sessionId }))).status).toBe(403);
    }
    stripe.mockResolvedValueOnce(Response.json(paid));
    const download = await handleSheetCheck(request("download", { sessionId }));
    expect(download.headers.get("content-disposition")).toContain("attachment");
    expect(await download.text()).toBe(process.env.SHEETCHECK_HTML);
  } finally {
    stripe.mockRestore();
    if (priorKey === undefined) delete process.env.STRIPE_SECRET_KEY;
    else process.env.STRIPE_SECRET_KEY = priorKey;
    if (priorFile === undefined) delete process.env.SHEETCHECK_HTML;
    else process.env.SHEETCHECK_HTML = priorFile;
  }
});
