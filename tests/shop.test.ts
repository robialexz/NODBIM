import { expect, test } from "bun:test";
import { shopHead, shopCopy } from "../src/lib/shop-content";
import { alternatePath } from "../src/lib/i18n";

for (const en of [true, false]) {
  const path = en ? "/en/shop" : "/magazin";
  test(path + " has consistent offer, language links and visible answers", () => {
    const { links, scripts } = shopHead(en);
    expect(links[0]?.href).toBe("https://nodbim.com" + path);
    expect(alternatePath(path, en ? "ro" : "en")).toBe(en ? "/magazin" : "/en/shop");
    const graph = JSON.parse(scripts[0]?.children ?? "{}")["@graph"];
    expect(graph[0].offers).toMatchObject({ priceCurrency: "EUR", price: "19.00" });
    expect(graph[1].mainEntity).toEqual(
      shopCopy(en).faq.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    );
  });
}
