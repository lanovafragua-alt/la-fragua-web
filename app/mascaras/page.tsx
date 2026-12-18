import { ArrowDown, Check, ChevronDown } from "lucide-react";
import { MaskGrid } from "@/components/MaskGrid";
import { MaskContact, MaskDelivery, MaskSafety } from "@/components/MaskOrder";
import { MaskPrompt } from "@/components/MaskPrompt";
import { maskPoster, masks, masksPath } from "@/lib/masks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Máscaras de airsoft personalizadas e impresión 3D",
  description: "Explora las máscaras de La Fragua en 3D o encarga un diseño a medida para airsoft, cosplay o decoración. Envío incluido a España peninsular.",
  path: masksPath,
  image: maskPoster("oni"),
});

const included = [
  "Diseño y ajuste a tu cara",
  "Hasta 3 revisiones",
  "Pintura a mano",
  "Envío a España peninsular",
];

const basePrice = 130;
const extraColorPrice = 15;

const plans = [
  {
    name: "A tu medida",
    price: basePrice,
    from: true,
    description: (
      <>
        <p>
          Impresión en PLA rígido con <strong>hasta 2 colores</strong>, almohadillas,
          correa, ventilación y espacio para tus gafas.
        </p>
        <div className="rounded-md bg-white/5 px-3 py-3 sm:px-4">
          <p><strong>+{extraColorPrice} €</strong> por color impreso adicional. Solo cuenta el filamento.</p>
          <dl className="mt-3 grid grid-cols-3 divide-x divide-white/15 text-center">
            {[3, 4, 5].map((colors) => (
              <div key={colors} className="flex flex-col items-center sm:flex-row sm:justify-center sm:gap-2">
                <dt>{colors} colores</dt>
                <dd className="text-base font-semibold text-bone">{basePrice + (colors - 2) * extraColorPrice} €</dd>
              </div>
            ))}
          </dl>
        </div>
      </>
    ),
  },
  {
    name: "Con expositor",
    price: 200,
    from: false,
    description: (
      <>
        <p>
          Incluye la opción 1 con <strong>hasta 5 colores impresos</strong>,
          acolchado mejorado y doble correa ajustable de 4 puntos.
        </p>
        <p>
          Tienes prioridad en el taller, caja con tu nombre, peana y certificado
          de autoría firmado y numerado.
        </p>
        <p><span className="font-semibold text-ember-300">De regalo:</span> un llavero de tu máscara y una tarjeta NFC.</p>
      </>
    ),
  },
  {
    name: "Con gafas y malla",
    price: 250,
    from: true,
    description: (
      <>
        <p>Incluye la opción 2 más <strong>gafas independientes</strong> y malla metálica en la máscara.</p>
        <div className="border-l-2 border-ember-300 pl-3">
          <p>Antes del pago revisamos el ajuste y la documentación de las gafas.</p>
          <MaskSafety />
        </div>
      </>
    ),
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

      <section id="encargos" aria-labelledby="encargos-title" className="scroll-mt-20 border-y border-white/10 bg-[#171a1a]">
        <div className="mx-auto grid max-w-7xl items-start gap-7 px-4 py-10 sm:px-8 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:py-14">
          <div>
            <h2 id="encargos-title" className="text-balance text-3xl font-semibold sm:text-4xl">
              ¿Qué quieres incluir <span className="text-ember-300">en tu máscara?</span>
            </h2>
            <h3 className="mt-6 flex items-center gap-4 font-semibold text-ember-300 after:h-px after:grow after:bg-white/15">
              Todas incluyen
            </h3>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2 sm:text-base lg:grid-cols-1">
              {included.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check size={18} strokeWidth={2.5} className="shrink-0 text-ember-300" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <ol className="divide-y divide-white/15 border-y border-white/15 lg:border-t-0">
              {plans.map(({ name, price, from, description }, index) => (
                <li key={name} className="py-5 lg:first:pt-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-lg font-semibold leading-tight sm:gap-3 sm:text-xl">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ember-300 text-base text-zinc-950 sm:size-8">
                        {index + 1}
                      </span>
                      {name}
                    </h3>
                    <p className="shrink-0 text-right text-xl font-semibold leading-tight text-ember-300 sm:text-2xl">
                      {from && <span className="block text-xs font-medium sm:inline sm:text-sm">Desde </span>}
                      {price} €
                    </p>
                  </div>
                  <div className="mt-3 space-y-2 text-sm leading-6 text-zinc-300 [&_strong]:text-bone">
                    {description}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-6 text-zinc-300">
              El TPU flexible, los diseños de mayor cobertura y los envíos fuera de la Península se presupuestan por separado.
            </p>
          </div>
          <div className="space-y-4 border-t border-white/15 pt-5">
            <p className="text-lg font-semibold">
              Dime si prefieres la opción <span className="text-ember-300">1, 2 o 3</span> y cuéntame tu idea.
            </p>
            <p className="text-sm leading-6 text-zinc-300">
              Puedes enviarme un boceto o una imagen. ¿Solo quieres añadir un extra? Dime cuál.
            </p>
            <MaskContact />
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
