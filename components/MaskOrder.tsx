import { Clock3, Send, SlidersHorizontal, Truck } from "lucide-react";
import Link from "next/link";
import { maskOrderHref } from "@/lib/masks";
import { contact } from "@/lib/site";

export function MaskContact({ slug }: { slug: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-5">
      <Link
        href={maskOrderHref(slug)}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-ember-300 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-ember-200 sm:px-5"
      >
        <SlidersHorizontal size={17} aria-hidden="true" /> Configurar mi máscara
      </Link>
      <a
        href={contact.instagram}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-ember-300"
      >
        <Send size={16} aria-hidden="true" />
        <span><span className="sr-only sm:not-sr-only">Escribir por </span>Instagram</span>
      </a>
    </div>
  );
}

export function MaskDelivery() {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-300">
      <span className="flex items-center gap-2">
        <Clock3 size={16} aria-hidden="true" /> Plazo habitual: 1-2 semanas
      </span>
      <span className="flex items-center gap-2">
        <Truck size={17} aria-hidden="true" /> Envío incluido a España peninsular
      </span>
    </div>
  );
}

export function MaskSafety() {
  return (
    <p className="text-sm leading-6 text-zinc-400">
      Para airsoft, ni la máscara ni la malla metálica sustituyen la{" "}
      <a
        href="https://federacion-espa-airsoft.es/normativa-f-e-a/"
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-4 hover:text-bone"
      >protección ocular homologada</a>. Consulta las normas de tu campo.
    </p>
  );
}
