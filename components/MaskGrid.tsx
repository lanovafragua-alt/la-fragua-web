import { ArrowUpRight, Box } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { maskHref, maskPoster, type Mask } from "@/lib/masks";

export function MaskGrid({ models }: { models: readonly Mask[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {models.map(({ slug, name, priceFrom }, index) => (
        <li key={slug} className="min-w-0">
          <Link
            href={maskHref(slug)}
            prefetch={false}
            className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#181a1a] text-bone transition-colors hover:border-ember-300 focus-visible:outline-2 focus-visible:outline-ember-300"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={maskPoster(slug)}
                alt=""
                fill
                sizes="(max-width: 639px) 48vw, (max-width: 1023px) 33vw, (max-width: 1279px) 25vw, 230px"
                priority={index < 2}
                className="object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
              />
              <span className="absolute left-3 top-2 flex items-center gap-1 text-[11px] font-medium text-zinc-300 sm:left-4 sm:top-3">
                <Box size={14} aria-hidden="true" /> 3D
              </span>
            </div>
            <div className="flex grow flex-col justify-between gap-2 border-t border-white/10 bg-white/[0.03] p-3 sm:p-4">
              <h2 className="text-sm font-semibold leading-snug sm:text-base">{name}</h2>
              <div className="flex items-center justify-between gap-1">
                {priceFrom === null ? (
                  <p className="text-sm font-semibold leading-7 text-ember-300">Consultar precio</p>
                ) : (
                  <p className="text-xs text-zinc-300">
                    Desde <strong className="whitespace-nowrap text-lg font-semibold text-ember-300 sm:text-xl">{priceFrom} €</strong>
                  </p>
                )}
                <ArrowUpRight size={17} className="shrink-0 text-zinc-400 group-hover:text-ember-300" aria-hidden="true" />
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
