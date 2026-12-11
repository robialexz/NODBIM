import { shopCopy } from "@/lib/shop-content";

export function ShopFaq({ en }: { en: boolean }) {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16" aria-labelledby="shop-faq">
      <h2 id="shop-faq" className="mb-6 text-3xl font-semibold">
        {en ? "Before you buy SheetCheck" : "Înainte să cumperi SheetCheck"}
      </h2>
      {shopCopy(en).faq.map(([question, answer]) => (
        <details key={question} className="border-t border-border py-5">
          <summary className="cursor-pointer font-medium">{question}</summary>
          <p className="mt-3 max-w-prose leading-relaxed">{answer}</p>
        </details>
      ))}
    </section>
  );
}
