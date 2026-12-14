import { ArrowDown, ChevronDown } from "lucide-react";
import { MaskGrid } from "@/components/MaskGrid";
import { MaskContact, MaskDelivery, MaskSafety } from "@/components/MaskOrder";
import { MaskPrompt } from "@/components/MaskPrompt";
import { handPaintingFrom, maskPoster, masks, masksPath } from "@/lib/masks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Máscaras de airsoft personalizadas e impresión 3D",
  description: "Explora las máscaras de La Fragua en 3D o encarga un diseño a medida para airsoft, cosplay o decoración. Envío incluido a España peninsular.",
  path: masksPath,
  image: maskPoster("oni"),
});

const plans = [
  {
    name: "Normal",
    priceFrom: 100,
    description: "Diseño adaptado a tu cara, impresión en PLA rígido con los colores del diseño, espumas interiores y correa.",
  },
  {
    name: "Premium",
    priceFrom: 200,
    description: "Todo lo del Normal, pintado a mano, caja negra acolchada que sirve de expositor y un llavero en miniatura de tu máscara. La tarjeta NFC abre la página de tu pieza y su vídeo de Instagram.",
  },
  {
    name: "Ultra Premium",
    priceFrom: 240,
    description: "Todo lo del Premium, más rejilla metálica y gafas adaptadas al conjunto. El modelo de gafas y su protección están pendientes de verificación. No se ofrece como equipo homologado.",
  },
];

const questions = [
  {
    title: "¿Cómo empiezo si solo tengo una idea?",
    answer: "Cuéntame qué tienes en mente o envíame una referencia por privado. Si quieres probar ideas con IA, cambia las opciones entre corchetes de este texto y mándame la imagen que más te guste.",
    extra: <MaskPrompt />,
  },
  {
    title: "¿Qué necesitas para ajustarla a mi cara?",
    answer: "Te pediré por privado una foto de frente, sin inclinar la cabeza, y cuatro medidas aproximadas: distancia entre pupilas, ancho de boca, ancho de mandíbula y distancia del entrecejo a la barbilla. Si usas gafas, dime qué modelo tienes para valorar el encaje.",
  },
  {
    title: "¿Puedo ver el diseño antes de imprimirlo?",
    answer: "Sí. Ajusto la pieza a tu cara en Blender y te enseño el modelo 3D. Solemos hacer hasta tres revisiones antes de imprimir. Si al recibirla necesitas un retoque, escríbeme para valorar el ajuste según el material y la pintura.",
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
    <div className="scroll-mt-20 bg-graphite-950 text-bone">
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
            Encargar un diseño propio <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <MaskGrid models={masks} />
        <div className="mt-6"><MaskDelivery /></div>
      </section>

      <section id="encargos" className="scroll-mt-16 border-y border-white/10 bg-[#171a1a]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-14">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Tu máscara desde cero</h2>
            <p className="mb-5 mt-4 max-w-lg leading-7 text-zinc-300">
              ¿Tienes una idea distinta? Mándame un boceto o una imagen. Te daré un presupuesto según la complejidad, los colores, el material y el acabado.
            </p>
            <MaskContact />
          </div>
          <div className="space-y-5">
            {plans.map(({ name, priceFrom, description }) => (
              <div key={name} className="border-b border-white/15 pb-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-xl font-semibold">{name}</h3>
                  <p className="font-semibold text-ember-300">Desde {priceFrom} €</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{description}</p>
              </div>
            ))}
            <p className="text-sm leading-6 text-zinc-300">
              <strong className="text-bone">Pintado a mano:</strong> desde {handPaintingFrom} € extra sobre el precio Normal de tu máscara.
              El material flexible (TPU) se presupuesta aparte.
            </p>
            <MaskSafety />
          </div>
        </div>
      </section>

      <section id="proceso" className="mx-auto grid max-w-7xl scroll-mt-16 gap-6 px-4 py-10 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-14">
        <h2 className="text-3xl font-semibold sm:text-4xl">Cómo encargarla</h2>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {questions.map(({ title, answer, extra }) => (
            <details key={title} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold hover:text-ember-300 [&::-webkit-details-marker]:hidden">
                {title}<ChevronDown size={18} aria-hidden="true" className="shrink-0 text-ember-300 group-open:rotate-180" />
              </summary>
              <div className="pb-5 text-sm leading-6 text-zinc-300">
                <p>{answer}</p>
                {extra}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
