import { ArrowDown, ChevronDown } from "lucide-react";
import Image from "next/image";
import { MaskConfigurator } from "@/components/MaskConfigurator";
import { MaskGrid } from "@/components/MaskGrid";
import { MaskDelivery } from "@/components/MaskOrder";
import { maskPoster, masks, masksPath } from "@/lib/masks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Máscaras de airsoft personalizadas e impresión 3D",
  description: "Explora las máscaras de La Fragua en 3D o encarga un diseño a medida para airsoft, cosplay o decoración. Envío incluido a España peninsular.",
  path: masksPath,
  image: maskPoster("oni"),
});

const questions = [
  {
    title: "¿Cómo empiezo si solo tengo una idea?",
    answer: "Puedes pasar directamente al resumen y dejarme tu correo. Te escribiré para concretar el diseño. Si quieres, también puedes subir una referencia o crearla con el texto para ChatGPT.",
  },
  {
    title: "¿Qué necesitas para ajustarla a mi cara?",
    answer: "Te pediré por privado una foto de frente, sin inclinar la cabeza, y cuatro medidas aproximadas: distancia entre pupilas, ancho de boca, ancho de mandíbula y distancia del entrecejo a la barbilla. Si usas gafas, dime qué modelo tienes para valorar el encaje.",
  },
  {
    title: "¿Puedo ver el diseño antes de imprimirlo?",
    answer: "Sí. Ajusto la pieza a tu cara en Blender y te enseño el modelo 3D. Todas las opciones incluyen hasta 3 revisiones antes de imprimir. Si al recibirla necesitas un retoque, escríbeme para valorar el ajuste según el material y la pintura.",
  },
  {
    title: "¿Cuándo y cómo se paga?",
    answer: "Primero acordamos el diseño, los acabados y el precio final. Cuando aceptas el presupuesto, el pago se realiza por Bizum o transferencia.",
  },
  {
    title: "¿Cuánto tarda y qué incluye el envío?",
    answer: "Calcula entre una y dos semanas para el encargo. Normalmente envío con Nacex, con unos dos días de tránsito. El envío está incluido en España peninsular. Para Baleares, Canarias, Ceuta o Melilla, consúltame antes de hacer el pedido.",
  },
];

export default function MasksPage() {
  return (
    <div className="forge-surface forge-dark scroll-mt-20 bg-graphite-950 text-bone">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 lg:py-12">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
          <div>
            <h1 className="text-3xl font-semibold sm:text-5xl">
              Máscaras <span className="text-ember-300">a medida</span>
            </h1>
            <p className="mt-3 text-sm leading-6 text-zinc-300 sm:text-base">
              Elige un modelo para airsoft, cosplay o decoración. Lo adapto a tu cara y lo imprimo en 3D.
            </p>
          </div>
          <a href="#encargos" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-ember-300 px-5 text-sm font-semibold text-zinc-950 transition hover:bg-ember-200">
            Configurar mi máscara <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <MaskGrid models={masks} />
        <div className="mt-6"><MaskDelivery /></div>
      </section>

      <MaskConfigurator />

      <section id="proceso" className="mx-auto grid max-w-7xl scroll-mt-16 gap-6 px-4 py-10 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-14">
        <h2 className="text-3xl font-semibold sm:text-4xl">Cómo encargarla</h2>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {questions.map(({ title, answer }) => (
            <details key={title} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold hover:text-ember-300 [&::-webkit-details-marker]:hidden">
                {title}<ChevronDown size={18} aria-hidden="true" className="shrink-0 text-ember-300 group-open:rotate-180" />
              </summary>
              <div className="pb-5 text-sm leading-6 text-zinc-300">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
      <a href="/images/mascaras/mascaras-la-fragua.png" target="_blank" rel="noopener noreferrer"
        className="mx-auto block max-w-lg px-4 pb-10 sm:px-0">
        <Image src="/images/mascaras/mascaras-la-fragua.png" width={1080} height={1920}
          alt="Ampliar la guía de máscaras: a tu medida desde 130 €, con expositor 200 € y con gafas y malla desde 250 €."
          sizes="(max-width: 512px) 100vw, 512px" className="h-auto w-full" />
      </a>
    </div>
  );
}
