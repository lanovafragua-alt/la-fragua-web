import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { MaskContact, MaskDelivery, MaskSafety } from "@/components/MaskOrder";
import { MaskViewer } from "@/components/MaskViewer";
import { maskHref, maskOrderHref, maskPoster, masks, masksPath } from "@/lib/masks";
import { pageMetadata } from "@/lib/seo";
import { maskQuoteHref } from "@/lib/site";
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

  const price = mask.priceFrom === null ? "" : ` desde ${mask.priceFrom} €`;
  return pageMetadata({
    title: `${mask.name} en 3D`,
    description: `${mask.name}${price}. Explórala en 3D y pide presupuesto a medida. Envío incluido a España peninsular.`,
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
    <section className="scroll-mt-20 bg-[#171a1a] text-bone">
      <div className="forge-surface forge-dark forge-viewer">
        <div className="mx-auto max-w-7xl px-5 pt-3 sm:px-8 sm:pt-6">
          <Link href={masksPath} className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-300 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> Máscaras
          </Link>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h1 className="text-3xl font-semibold sm:text-5xl">{mask.name}</h1>
            {mask.priceFrom === null ? (
              <Link href={maskOrderHref(mask.slug)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-ember-300 hover:text-ember-200">
                Consultar precio <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ) : (
              <p className="whitespace-nowrap text-xl font-semibold text-ember-300 sm:text-2xl">Desde {mask.priceFrom} €</p>
            )}
          </div>
        </div>
      </div>
      <MaskViewer key={mask.slug} {...mask} />
      <div className="mx-auto grid max-w-7xl items-start gap-5 border-t border-white/15 px-5 py-6 sm:px-8 lg:grid-cols-[1fr_auto]">
        <div className="lg:col-start-2 lg:row-start-1">
          <MaskContact slug={mask.slug} />
        </div>
        <div className="max-w-2xl space-y-3">
          <MaskDelivery />
          <p className="text-sm leading-6 text-zinc-300">
            Adapto este modelo a tu cara con una foto frontal y tus medidas.
            Incluye hasta 3 revisiones, pintura a mano, almohadillas y correa.
            El precio final depende del material, los colores impresos y los extras.
          </p>
          <MaskSafety />
          <div className="flex flex-wrap gap-x-6 text-sm font-semibold text-ember-300">
            <a href={maskQuoteHref(mask.name)} className="inline-flex min-h-11 items-center gap-2 hover:text-ember-200">
              <Mail size={16} aria-hidden="true" /> Escribir por correo
            </a>
            <Link href={`${masksPath}#proceso`} className="inline-flex min-h-11 items-center gap-2 hover:text-ember-200">
              Cómo encargarla <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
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
