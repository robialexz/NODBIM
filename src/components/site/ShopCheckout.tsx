import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site-config";

function post(action: "checkout" | "download", data: Record<string, string>) {
  return fetch("/api/sheetcheck/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    cache: "no-store",
  });
}

export function ShopCheckout({ en }: { en: boolean }) {
  const [state, setState] = useState<
    "loading" | "ready" | "closed" | "paying" | "failure" | "verify" | "download" | "retry"
  >("loading");
  const session = useRef("");
  const support = "mailto:" + site.email + "?subject=SheetCheck";

  async function download() {
    setState("verify");
    try {
      const result = await post("download", { sessionId: session.current });
      if (!result.ok || !result.headers.get("content-disposition")?.includes("attachment")) {
        throw new Error("Missing file");
      }
      const url = URL.createObjectURL(await result.blob());
      const a = document.createElement("a");
      a.download = "SheetCheck.html";
      a.href = url;
      document.body.append(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      setState("download");
    } catch {
      setState("retry");
    }
  }

  useEffect(() => {
    if (session.current) return;
    const id = new URLSearchParams(location.hash.slice(1)).get("sheetcheck-session");
    if (id) {
      history.replaceState(history.state, "", location.pathname + location.search);
      session.current = id;
      void download();
      return;
    }
    const controller = new AbortController();
    void fetch("/api/sheetcheck/status", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const data: unknown = await response.json();
        if (!controller.signal.aborted) {
          setState(
            response.ok &&
              data &&
              typeof data === "object" &&
              "available" in data &&
              data.available === true
              ? "ready"
              : "closed",
          );
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setState("closed");
      });
    return () => controller.abort();
  }, []);

  async function pay() {
    setState("paying");
    try {
      const res = await post("checkout", { locale: en ? "en" : "ro" });
      const value: unknown = await res.json();
      if (
        !res.ok ||
        !value ||
        typeof value !== "object" ||
        !("checkoutUrl" in value) ||
        typeof value.checkoutUrl !== "string" ||
        new URL(value.checkoutUrl).origin !== "https://checkout.stripe.com"
      ) {
        throw new Error("Checkout unavailable");
      }
      location.assign(value.checkoutUrl);
    } catch {
      setState("failure");
    }
  }

  const labels = {
    loading: en ? "Checking availability…" : "Verificăm disponibilitatea…",
    ready: en ? "One-time payment by card via Stripe" : "Plată unică prin card, prin Stripe",
    closed: en ? "Online payment is not available yet." : "Plata online nu este disponibilă încă.",
    paying: en ? "Opening Stripe…" : "Se deschide Stripe…",
    failure: en
      ? "Could not open Stripe. Try again or contact us."
      : "Stripe nu s-a deschis. Reîncearcă sau scrie-ne.",
    verify: en ? "Verifying payment…" : "Verificăm plata…",
    download: en
      ? "Download started. Check your downloads."
      : "Descărcarea a început. Verifică dosarul de descărcări.",
    retry: en
      ? "Download unavailable. Retry or contact us before paying again."
      : "Descărcarea nu a reușit. Reîncearcă sau scrie-ne înainte de a plăti din nou.",
  };
  const button =
    "mt-5 min-h-12 w-full bg-foreground px-4 py-3 font-medium text-background hover:bg-primary";
  return (
    <aside className="border border-border bg-background p-6 md:p-8">
      <p className="tech-label">SheetCheck · HTML</p>
      <p className="my-4 font-display text-4xl font-semibold">19 EUR</p>
      <p>
        {en
          ? "Romanian interface. Offline use. No subscription."
          : "Interfață în română. Funcționează offline, fără abonament."}
      </p>
      <p className="mt-5 text-sm" role="status">
        {labels[state]}
      </p>
      {(state === "ready" || state === "failure") && (
        <button className={button} type="button" onClick={() => void pay()}>
          {en ? "Pay €19 by card" : "Plătește 19 EUR cu cardul"}
        </button>
      )}
      {(state === "retry" || state === "download") && (
        <button className={button} type="button" onClick={() => void download()}>
          {en ? "Download again" : "Descarcă din nou"}
        </button>
      )}
      <a className="mt-4 inline-block py-2 text-sm underline underline-offset-4" href={support}>
        {state === "closed"
          ? en
            ? "Ask about availability"
            : "Întreabă despre disponibilitate"
          : site.email}
      </a>
    </aside>
  );
}
