import { natal } from "./natal";
import type { Campaign, Variant } from "./types";

/** Campanha publicada. Para uma nova data sazonal, crie a pasta e troque aqui. */
export const ACTIVE_CAMPAIGN: Campaign = natal;

export function getVariant(slug?: string): Variant | undefined {
  if (!slug) return ACTIVE_CAMPAIGN.defaultVariant;
  return ACTIVE_CAMPAIGN.variants.find((v) => v.slug === slug);
}
