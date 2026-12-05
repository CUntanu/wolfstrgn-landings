import { STORE_URL } from "@/lib/landings";

export function parseCatalogPrices(xml: string, handles: readonly string[]) {
  const wanted = new Set(handles.map((handle) => `/products/${handle}`));
  const result = new Map<string, { amount: number }>();
  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const href = item.match(/<g:link>([^<]+)<\/g:link>/)?.[1]?.trim();
    const price = item.match(/<g:price>\s*(\d+(?:\.\d{1,2})?)\s+EUR\s*<\/g:price>/)?.[1];
    if (!href || !price || !/<g:availability>\s*in_stock\s*<\/g:availability>/.test(item)) continue;
    let url: URL;
    try { url = new URL(href.replaceAll("&amp;", "&")); } catch { continue; }
    if (url.origin !== STORE_URL || !wanted.has(url.pathname)) continue;
    const handle = url.pathname.slice("/products/".length);
    const amount = Number(price);
    if (!Number.isFinite(amount) || amount <= 0) continue;
    const previous = result.get(handle);
    if (!previous || amount < previous.amount) result.set(handle, { amount });
  }
  return result;
}

export async function getCatalogPrices(handles: readonly string[]) {
  try {
    const response = await fetch(`${STORE_URL}/google-shopping.xml`, { signal: AbortSignal.timeout(8000) });
    if (response.ok) return parseCatalogPrices(await response.text(), handles);
  } catch {
    // When the feed is unavailable, the product links still work without guessed prices.
  }
  console.warn("No se pudieron leer los precios del catálogo WOLFSTRGN.");
  return new Map<string, { amount: number }>();
}
