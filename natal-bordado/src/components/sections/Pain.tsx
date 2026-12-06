import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { Section, Title } from "../ui";

export function Pain({ c }: { c: Campaign }) {
  const [a, b] = c.pain.images;
  return (
    <Section className="linen">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Title>{c.pain.title}</Title>
          <p className="mt-5 text-lg text-ink-soft">{c.pain.text}</p>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            {c.pain.points.map((p) => (
              <div key={p.title} className="border-t-2 border-dashed border-gold pt-3">
                <dt className="font-bold text-pine">{p.title}</dt>
                <dd className="mt-1 text-[15px] text-ink-soft">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[480px]">
          <div className="page-shadow absolute left-0 top-0 w-[64%] -rotate-2 overflow-hidden rounded-md bg-paper">
            <Image src={a.src} alt={a.alt} width={a.w} height={a.h} sizes="(min-width: 768px) 300px, 62vw" />
          </div>
          <div className="page-shadow absolute bottom-0 right-0 w-[64%] rotate-2 overflow-hidden rounded-md bg-paper">
            <Image src={b.src} alt={b.alt} width={b.w} height={b.h} sizes="(min-width: 768px) 300px, 62vw" />
          </div>
        </div>
      </div>
    </Section>
  );
}
