import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MaskViewer } from "@/components/MaskViewer";
import { maskHref, maskPoster, masks, masksPath } from "@/lib/masks";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type MaskPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return masks.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: MaskPageProps): Promise<Metadata> {
  const { slug } = await params;
  const mask = masks.find((item) => item.slug === slug);
  if (!mask) return {};

  return pageMetadata({
    title: `${mask.name} en 3D`,
    description: `Explora el modelo 3D de ${mask.name.toLowerCase()} en La Fragua.`,
    path: maskHref(mask.slug),
    image: maskPoster(mask.slug),
    noIndex: true,
  });
}

export default async function MaskPage({ params }: MaskPageProps) {
  const { slug } = await params;
  const index = masks.findIndex((item) => item.slug === slug);
  const mask = masks[index];
  if (!mask) notFound();
  const nextMask = masks[(index + 1) % masks.length];

  return (
    <section className="bg-[#171a1a] text-bone">
      <div className="mx-auto max-w-7xl px-5 pb-1 pt-6 sm:px-8 sm:pt-10">
        <Link href={masksPath} className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-300 hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" /> Máscaras
        </Link>
        <h1 className="mt-1 text-3xl font-semibold sm:text-5xl">{mask.name}</h1>
      </div>
      <MaskViewer key={mask.slug} {...mask} />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 border-t border-white/15 px-5 py-3 sm:px-8">
        <span className="text-xs font-medium tabular-nums text-zinc-400">
          {String(index + 1).padStart(2, "0")} / {String(masks.length).padStart(2, "0")}
        </span>
        <Link href={maskHref(nextMask.slug)} prefetch={false} className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-200 hover:text-[#ffac7c]" aria-label={`Siguiente: ${nextMask.name}`}>
          {nextMask.name} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
