"use client";

import { tracking } from "@/config/tracking";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const KEY = "fc_origin";

/** Guarda os parâmetros de origem da visita (último clique com parâmetros vence). */
export function captureOrigin(): void {
  try {
    const q = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of tracking.params) {
      const v = q.get(k);
      if (v) found[k] = v;
    }
    if (Object.keys(found).length) sessionStorage.setItem(KEY, JSON.stringify(found));
  } catch {
    /* navegação privada sem storage: segue só com a URL atual */
  }
}

function origin(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    Object.assign(out, JSON.parse(sessionStorage.getItem(KEY) || "{}"));
  } catch {
    /* ignora */
  }
  const q = new URLSearchParams(window.location.search);
  for (const k of tracking.params) {
    const v = q.get(k);
    if (v) out[k] = v;
  }
  return out;
}

/** Acrescenta os parâmetros de origem ao link de checkout, sem sobrescrever os que o link já traz. */
export function withOrigin(url: string): string {
  try {
    const u = new URL(url);
    for (const [k, v] of Object.entries(origin())) if (!u.searchParams.has(k)) u.searchParams.set(k, v);
    return u.toString();
  } catch {
    return url;
  }
}

const fired = new Set<string>();

/** Os scripts de pixel carregam depois da página: espera até ~6 s por eles. */
function whenReady(fn: () => void, tries = 20): void {
  const needsMeta = !!tracking.metaPixelId && !window.fbq;
  const needsGa = !!tracking.ga4Id && !window.gtag;
  if ((needsMeta || needsGa) && tries > 0) {
    setTimeout(() => whenReady(fn, tries - 1), 300);
    return;
  }
  fn();
}
const eventId = (name: string) => `${name}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}`;

type Item = { id: string; name: string; price: number };

/** ViewContent / view_item: uma vez por carregamento de página. */
export function trackViewContent(content: string, items: Item[], variant: string): void {
  if (fired.has("vc")) return;
  fired.add("vc");
  const value = Math.min(...items.map((i) => i.price));
  whenReady(() => {
  window.fbq?.("track", "ViewContent", {
    content_name: content,
    content_ids: items.map((i) => i.id),
    content_type: "product",
    value,
    currency: tracking.currency,
    variant,
  }, { eventID: eventId("vc") });
  window.gtag?.("event", "view_item", {
    currency: tracking.currency,
    value,
    items: items.map((i) => ({ item_id: i.id, item_name: i.name, price: i.price })),
    variant,
  });
  });
}

let lastCheckout = 0;

/** InitiateCheckout / begin_checkout: no clique do botão do plano, ignorando cliques repetidos em 2 s. */
export function trackInitiateCheckout(item: Item, variant: string): void {
  const now = Date.now();
  if (now - lastCheckout < 2000) return;
  lastCheckout = now;
  window.fbq?.("track", "InitiateCheckout", {
    content_name: item.name,
    content_ids: [item.id],
    content_type: "product",
    value: item.price,
    currency: tracking.currency,
    num_items: 1,
    variant,
  }, { eventID: eventId("ic") });
  window.gtag?.("event", "begin_checkout", {
    currency: tracking.currency,
    value: item.price,
    items: [{ item_id: item.id, item_name: item.name, price: item.price }],
    variant,
  });
}
