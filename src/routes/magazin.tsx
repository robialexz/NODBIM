import { createFileRoute } from "@tanstack/react-router";
import Shop from "@/components/site/Shop";
import { shopHead } from "@/lib/shop-content";

export const Route = createFileRoute("/magazin")({
  head: () => shopHead(false),
  component: () => <Shop en={false} />,
});
