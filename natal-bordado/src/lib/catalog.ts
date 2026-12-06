import catalog from "@/campaigns/natal/catalog.json";
import gallery from "@/campaigns/natal/gallery.json";

type Entry = { name: string; category: string };
const CATALOG = catalog as Record<string, Entry>;

export const riscoImg = (code: string) => `/img/natal/risco-${code}.webp`;
export const acabamentoImg = (code: string) => `/img/natal/acabamento-${code}.webp`;
export const riscoName = (code: string) => CATALOG[code]?.name ?? `Risco ${code}`;
export const riscoCategory = (code: string) => CATALOG[code]?.category ?? "";

export const galleryCategories = gallery.categories.map((c) => ({
  ...c,
  items: c.codes.map((code) => ({ code, name: riscoName(code), img: riscoImg(code) })),
}));
