"use client";

import { useEffect } from "react";
import { captureOrigin, trackViewContent } from "@/lib/tracking";

type Props = { content: string; items: { id: string; name: string; price: number }[]; variant: string };

/** Guarda UTMs e afins e dispara ViewContent uma vez por carregamento. */
export function PageEvents({ content, items, variant }: Props) {
  useEffect(() => {
    captureOrigin();
    trackViewContent(content, items, variant);
    // dispara somente na montagem
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
