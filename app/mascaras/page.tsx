import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { maskHref, maskPoster, masks, masksPath } from "@/lib/masks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Máscaras",
  description: "Colección de máscaras de La Fragua. Explora cada diseño en un visor 3D interactivo.",
  path: masksPath,
  image: maskPoster(masks[0].slug),
});

export default function MasksPage() {
  return (
    <section className="bg-[#171a1a] text-bone">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
        <p className="mb-3 text-sm font-medium text-[#ffac7c]">La Fragua / Proyectos</p>
        <h1 className="text-4xl font-semibold sm:text-6xl">Máscaras</h1>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {masks.map(({ slug, name }) => (
            <Link key={slug} href={maskHref(slug)} prefetch={false} className="group min-w-0 overflow-hidden rounded-lg border border-white/15 bg-[#202323] transition hover:border-[#ffac7c]">
              <div className="relative aspect-square bg-[#171a1a]">
                <Image src={maskPoster(slug)} alt="" fill sizes="(max-width: 1023px) 50vw, 33vw" className="object-cover" />
              </div>
              <div className="flex min-h-16 items-center justify-between gap-2 border-t border-white/10 p-3 sm:p-4">
                <h2 className="text-sm font-semibold sm:text-base">{name}</h2>
                <ArrowUpRight size={16} className="shrink-0 text-[#ffac7c]" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
