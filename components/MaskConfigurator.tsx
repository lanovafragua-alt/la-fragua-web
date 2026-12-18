"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { type FormEvent, Suspense, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleCheck, Copy, ImagePlus, Loader2, Mail, Pencil, Send, Trash2 } from "lucide-react";
import { MaskSafety } from "@/components/MaskOrder";
import { MaskPrompt } from "@/components/MaskPrompt";
import { extraColorPrice, hasMaskInbox, maskEstimate, maskPlans, maskRequestEmail, sendMaskRequest } from "@/lib/mask-request";
import { maskPoster, masks, type Mask } from "@/lib/masks";
import { contact } from "@/lib/site";

const steps = ["Versión", "Diseño", "Contacto"];
const questions = [
  <>¿Qué quieres incluir <span className="text-ember-300">en tu máscara?</span></>,
  <>¿Cómo <span className="text-ember-300">te la imaginas?</span></>,
  <>¿Dónde te envío <span className="text-ember-300">el presupuesto?</span></>,
];
const included = ["Diseño y ajuste a tu cara", "Hasta 3 revisiones", "Pintura a mano", "Envío a España peninsular"];
const descriptions = [
  <>PLA rígido con <strong>hasta 2 colores</strong>, almohadillas, correa, ventilación y espacio para tus gafas.</>,
  <>Todo lo anterior con <strong>hasta 5 colores impresos</strong>, acolchado mejorado y doble correa ajustable de 4 puntos. Prioridad en el taller, caja con tu nombre, peana y certificado de autoría firmado y numerado.
    <span className="mt-1 block"><strong>De regalo:</strong> llavero de tu máscara y tarjeta NFC.</span></>,
  <>La opción 2 más <strong>gafas independientes</strong> y malla metálica en la máscara. Antes del pago revisamos el ajuste y la documentación de las gafas.</>,
];
const field = "mt-2 block min-h-12 w-full min-w-0 scroll-mt-24 rounded-md border border-white/25 bg-graphite-950 px-3 py-2.5 text-base font-normal text-bone placeholder:text-zinc-500 focus:border-ember-300 focus:outline-2 focus:outline-ember-300/30";
const primary = "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md bg-ember-300 px-5 text-sm font-semibold text-zinc-950 transition hover:bg-ember-200 disabled:cursor-wait disabled:opacity-70";
const secondary = "inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-ember-300";

function MaskPreview({ model }: { model?: Mask }) {
  return (
    <div className="flex items-center justify-center">
      {model ? (
        <Image src={maskPoster(model.slug)} alt={model.name} width={280} height={280} className="size-32 object-contain lg:size-60" />
      ) : (
        ["oni-militar", "oni", "calavera-plateada"].map((slug) => (
          <Image key={slug} src={maskPoster(slug)} alt="" width={180} height={180}
            className="w-1/3 max-w-28 object-contain mix-blend-lighten even:scale-110 lg:max-w-44" />
        ))
      )}
    </div>
  );
}

function PlanPicker({ plan, model, onChange }: { plan: number; model?: Mask; onChange: (plan: number) => void }) {
  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">Versión de la máscara</legend>
      {maskPlans.map(({ name }, index) => (
        <label key={name} className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/20 px-3 py-3.5 transition hover:border-ember-300/60 has-checked:border-ember-300 has-checked:bg-ember-300/5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember-300 sm:px-5">
          <input type="radio" name="version" checked={plan === index} onChange={() => onChange(index)}
            className="mt-1 size-4 shrink-0 cursor-pointer accent-ember-300" />
          <span className="grow">
            <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="text-base font-semibold sm:text-lg">{index < 3 && `${index + 1}. `}{name}</span>
              <span className="whitespace-nowrap font-semibold text-ember-300">{maskEstimate(index, model?.priceFrom)}</span>
            </span>
            {descriptions[index] && (
              <span className="mt-1 block text-sm leading-5 text-zinc-300 [&_strong]:text-bone">{descriptions[index]}</span>
            )}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

type Reference = { file: File; url: string };

function ReferencePreview({ image }: { image: Reference }) {
  return (
    <figure className="flex items-center gap-3 text-sm text-zinc-300">
      <Image src={image.url} unoptimized alt="Referencia para tu máscara" width={104} height={104} className="size-24 shrink-0 rounded-md object-contain" />
      <figcaption className="wrap-anywhere">{image.file.name}</figcaption>
    </figure>
  );
}

function EmailBackup({ draft, failed }: { draft: ReturnType<typeof maskRequestEmail>; failed: boolean }) {
  const [copied, setCopied] = useState(false);
  const [showText, setShowText] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setCopied(true);
    } catch {
      setShowText(true);
    }
  }

  return (
    <div role="status" className="space-y-2 border-l-2 border-ember-300 pl-4 text-sm leading-6">
      <p>{failed ? "No he podido confirmar el envío. Puedes reintentarlo o enviar la solicitud por correo." : "Tu mensaje está preparado. Pulsa Enviar en tu correo para terminar."}</p>
      {draft.imageName && <p className="wrap-anywhere text-ember-200">Adjunta {draft.imageName} en tu correo antes de enviarlo.</p>}
      <p>{contact.email}</p>
      <div className="flex flex-wrap gap-x-4">
        <a href={draft.href} className={secondary}><Mail size={16} /> Abrir correo</a>
        <button type="button" className={secondary} onClick={copy}><Copy size={16} /> {copied ? "Copiado" : "Copiar solicitud"}</button>
      </div>
      {showText && <textarea readOnly aria-label="Solicitud para copiar" className={field} rows={6} value={draft.body} onFocus={(event) => event.target.select()} />}
    </div>
  );
}

function MaskBuilder({ initialModel, onReset }: { initialModel?: Mask; onReset?: () => void }) {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState(0);
  const [model, setModel] = useState(initialModel);
  const [purpose, setPurpose] = useState("Por decidir");
  const [image, setImage] = useState<Reference | null>(null);
  const [fileError, setFileError] = useState("");
  const [flexible, setFlexible] = useState(false);
  const [full, setFull] = useState(false);
  const [idea, setIdea] = useState("");
  const [outside, setOutside] = useState(false);
  const [sending, setSending] = useState(false);
  const [direct, setDirect] = useState<boolean | null>(null);
  const [draft, setDraft] = useState<ReturnType<typeof maskRequestEmail> | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const extraOnly = maskPlans[plan].price === null;
  const modelName = model?.name ?? (extraOnly ? "Otra máscara" : "Diseño desde cero");
  const estimate = maskEstimate(plan, model?.priceFrom);
  const needsIdea = extraOnly || (!model && !image);
  const separate = !extraOnly && (flexible || full || outside);
  const selection = {
    Modelo: modelName,
    Opcion: extraOnly ? maskPlans[plan].name : `${plan + 1}. ${maskPlans[plan].name}`,
    Uso: purpose,
    Material: extraOnly ? "" : flexible ? "TPU flexible" : "PLA rígido",
    Cobertura: extraOnly ? "" : full ? "Mayor cobertura" : "Estándar",
    Idea: idea.trim(),
    Estimacion: estimate + (separate ? " + extras por presupuestar" : ""),
  };

  useEffect(() => {
    if (image) return () => URL.revokeObjectURL(image.url);
  }, [image]);

  function chooseImage(file: File | null) {
    setFileError("");
    if (!file) {
      setImage(null);
    } else if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || !file.size) {
      setFileError("Elige una imagen JPG, PNG o WebP.");
    } else if (file.size > 7_000_000) {
      setFileError("La imagen supera los 7 MB. Elige otra más pequeña.");
    } else {
      setImage({ file, url: URL.createObjectURL(file) });
    }
  }

  function goTo(next: number) {
    setStep(next);
    setDraft(null);
    if (next === 1 && direct === null) {
      hasMaskInbox().then(setDirect).catch(() => setDirect(false));
    }
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.closest("section")?.scrollIntoView({ behavior: "instant" });
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (step < 2) {
      if (step === 1 && needsIdea && !idea.trim()) {
        const notes = event.currentTarget.querySelector("textarea");
        notes?.setCustomValidity(extraOnly ? "Indica qué extra necesitas." : "Cuéntame tu idea o sube una imagen.");
        notes?.reportValidity();
        notes?.setCustomValidity("");
        return;
      }
      goTo(step + 1);
      return;
    }
    if (direct === null) return;
    const data = new FormData(event.currentTarget);
    if (data.get("bot-field")) return;
    const body = new URLSearchParams({ "form-name": "mascaras", subject: "Presupuesto de máscara", ...selection });
    data.forEach((value, key) => body.set(key, String(value).trim()));
    const file = image?.file ?? null;
    if (!direct) {
      const message = maskRequestEmail(body, file);
      setDraft(message);
      window.location.assign(message.href);
      return;
    }
    setSending(true);
    setDraft(null);
    try {
      await sendMaskRequest(body, file);
      goTo(3);
    } catch {
      setDraft(maskRequestEmail(body, file));
    } finally {
      setSending(false);
    }
  }

  if (step === 3) {
    return (
      <div role="status" className="col-span-full mx-auto max-w-lg py-10 text-center">
        <CircleCheck size={44} className="mx-auto mb-4 text-ember-300" aria-hidden="true" />
        <h2 id="encargos-title" ref={heading} tabIndex={-1} className="text-3xl font-semibold outline-none">¡Solicitud enviada!</h2>
        <p className="mt-3 leading-7 text-zinc-300">Te escribiré por correo para concretar los detalles y el precio de tu máscara. No se ha realizado ningún cobro.</p>
        <button type="button" className={secondary} onClick={onReset}>Crear otra máscara <ArrowRight size={16} /></button>
      </div>
    );
  }

  return (
    <>
      <div className="min-w-0">
        <ol className="mb-5 flex gap-2 text-xs font-medium sm:text-sm" aria-label="Progreso">
          {steps.map((label, index) => (
            <li key={label} aria-current={step === index ? "step" : undefined}
              className={`grow basis-0 border-t-2 pt-2 ${index <= step ? "border-ember-300 text-ember-300" : "border-white/20 text-zinc-400"}`}>
              {index < step ? (
                <button type="button" disabled={sending} className="flex cursor-pointer items-center gap-1 hover:underline" onClick={() => goTo(index)}>
                  <Check size={15} aria-hidden="true" /> {label}
                </button>
              ) : `${index + 1}. ${label}`}
            </li>
          ))}
        </ol>
        <h2 id="encargos-title" ref={heading} tabIndex={-1} className="text-balance text-3xl font-semibold outline-none sm:text-4xl">{questions[step]}</h2>
        <div className={`mt-3 lg:mt-5 ${step === 2 ? "hidden lg:block" : ""}`}>
          <MaskPreview model={model} />
        </div>
        {step === 0 && (
          <>
            {model && <p className="text-center text-sm text-zinc-300">{model.name}</p>}
            <h3 className="mt-4 flex items-center gap-4 font-semibold text-ember-300 after:h-px after:grow after:bg-white/15">Todas incluyen</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm lg:grid-cols-1 lg:text-base">
              {included.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check size={17} strokeWidth={2.5} className="mt-0.5 shrink-0 text-ember-300" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </>
        )}
        {step === 1 && (
          <label className="mt-4 block text-sm font-semibold">¿De qué modelo partimos?
            <select className={field} value={model?.slug ?? ""} onChange={(e) => setModel(masks.find((item) => item.slug === e.target.value))}>
              <option value="">{extraOnly ? "Otra máscara" : "Diseño desde cero"}</option>
              {masks.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </label>
        )}
        {step === 2 && (
          <div className="mt-5 space-y-2 border-y border-white/15 py-4 text-sm leading-6 text-zinc-300">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-base font-semibold text-bone">{modelName}</h3>
              <button type="button" disabled={sending} onClick={() => goTo(1)} className="inline-flex cursor-pointer items-center gap-1 text-ember-300">
                <Pencil size={14} aria-hidden="true" /> Editar
              </button>
            </div>
            <p>{selection.Opcion} · {purpose}</p>
            {!extraOnly && <p>{selection.Material} · Cobertura {full ? "ampliada" : "estándar"}</p>}
            {selection.Idea && <p className="whitespace-pre-wrap wrap-anywhere">{selection.Idea}</p>}
            {image && <ReferencePreview image={image} />}
          </div>
        )}
      </div>

      <form method="POST" action="/__forms.html" onSubmit={submit} onInput={() => setDraft(null)} className="min-w-0 space-y-5">
        {step === 0 && (
          <>
            <PlanPicker plan={plan} model={model} onChange={setPlan} />
            {plan === 2 && <MaskSafety />}
          </>
        )}
        {step === 1 && (
          <>
            <fieldset>
              <legend className="mb-2 font-semibold">¿Para qué la usarás?</legend>
              <div className="flex flex-wrap gap-2">
                {["Airsoft", "Cosplay", "Decoración", "Por decidir"].map((choice) => (
                  <label key={choice} className="flex min-h-11 grow cursor-pointer items-center justify-center rounded-md border border-white/20 px-2 text-sm has-checked:border-ember-300 has-checked:bg-ember-300/10 has-checked:text-ember-300 has-focus-visible:outline-2">
                    <input type="radio" name="uso" className="sr-only" checked={purpose === choice} onChange={() => setPurpose(choice)} />
                    {choice}
                  </label>
                ))}
              </div>
            </fieldset>
            {purpose === "Airsoft" && <MaskSafety />}
            {!extraOnly && (
              <>
                <fieldset>
                  <legend className="mb-2 font-semibold">¿En qué material la quieres?</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {["Plástico rígido (PLA)", "Flexible (TPU)"].map((label, index) => (
                      <label key={label} className="flex min-h-12 cursor-pointer items-center justify-center rounded-md border border-white/20 px-2 py-2 text-center text-sm has-checked:border-ember-300 has-checked:bg-ember-300/10 has-checked:text-ember-300 has-focus-visible:outline-2">
                        <input type="radio" name="material" className="sr-only" checked={flexible === (index === 1)} onChange={() => setFlexible(index === 1)} />
                        {label}
                      </label>
                    ))}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">
                    Hasta {plan === 0 ? 2 : 5} colores impresos incluidos. <strong className="text-bone">+{extraColorPrice} € por color de filamento adicional.</strong> La pintura a mano está incluida.
                  </p>
                  <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm"><input className="size-4 accent-ember-300" type="checkbox" checked={full} onChange={(e) => setFull(e.target.checked)} /> Mayor cobertura</label>
                  <p className="text-sm text-zinc-400">El TPU flexible y la mayor cobertura se presupuestan aparte.</p>
                </fieldset>
              </>
            )}
            <label className="block font-semibold">
              {extraOnly ? "¿Qué extra necesitas?" : "Cuéntame tu idea"}
              {!needsIdea && <span className="font-normal text-zinc-400"> (opcional)</span>}
              <textarea rows={3} className={field} value={idea} onChange={(e) => setIdea(e.target.value)}
                required={needsIdea} maxLength={700}
                placeholder={extraOnly ? "Por ejemplo, una peana para mi Oni." : "Colores, símbolos, acabados o una referencia que te inspire…"} />
            </label>
            {!extraOnly && <MaskPrompt />}
            <div className="space-y-2">
              {image && <ReferencePreview image={image} />}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <label className="flex min-h-12 grow cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-white/40 px-3 text-sm font-semibold hover:border-ember-300 has-focus-visible:outline-2 has-focus-visible:outline-ember-300">
                  <ImagePlus size={18} aria-hidden="true" />
                  {image ? "Cambiar imagen" : "Subir imagen de referencia"}
                  <input type="file" name="Imagen" accept="image/jpeg,image/png,image/webp" className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) chooseImage(file);
                      event.target.value = "";
                    }} />
                </label>
                {image && <button type="button" className={secondary} onClick={() => chooseImage(null)}><Trash2 size={16} aria-hidden="true" /> Quitar</button>}
              </div>
              <p className="text-xs leading-5 text-zinc-400">JPG, PNG o WebP · Máximo 7 MB</p>
              {fileError && <p role="alert" className="text-sm text-ember-200">{fileError}</p>}
              {image && direct === false && <p className="text-sm text-zinc-300">Esta es una vista previa. Al final, adjunta la imagen en tu correo.</p>}
            </div>
          </>
        )}
        <fieldset hidden={step !== 2} disabled={step !== 2 || sending} className="space-y-4 text-sm font-semibold">
          <input name="bot-field" hidden tabIndex={-1} autoComplete="off" />
          <label className="block">Nombre
            <input className={field} name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label className="block">Correo electrónico
            <input className={field} name="email" autoComplete="email" type="email" maxLength={180} required />
          </label>
          <label className="block">Teléfono <span className="font-normal text-zinc-400">(opcional)</span>
            <input className={field} name="Telefono" autoComplete="tel" type="tel" maxLength={24} />
          </label>
          <label className="block">Zona de envío
            <select className={field} name="Envio" onChange={(e) => setOutside(e.target.selectedIndex === 1)}>
              <option>España peninsular</option>
              <option>Fuera de la Península</option>
            </select>
          </label>
          <p className="font-normal text-zinc-300">{outside ? "El envío fuera de la Península se presupuesta aparte." : "Envío incluido a España peninsular."}</p>
        </fieldset>
        {step > 0 && (
          <div aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-2 border-t border-white/15 pt-4">
            <span className="text-sm text-zinc-300">{maskPlans[plan].name}</span>
            <strong className="text-xl text-ember-300">{estimate}</strong>
            {separate && <span className="w-full text-sm text-zinc-300">Extras por presupuestar.</span>}
          </div>
        )}
        {step === 2 && <p className="text-sm leading-6 text-zinc-300">Es una solicitud de presupuesto, sin pago ni compromiso. Usaré tus datos para responder a este encargo.</p>}
        {step === 2 && direct === false && !draft && (
          <p className="text-sm text-ember-200">Se abrirá tu correo con la solicitud preparada. {image ? "Adjunta la imagen antes de enviarla." : "Confirma el envío allí."}</p>
        )}
        {draft && <EmailBackup draft={draft} failed={direct === true} />}
        <div className="flex flex-wrap items-center gap-3">
          {step > 0 && <button type="button" disabled={sending} className={secondary} onClick={() => goTo(step - 1)}><ArrowLeft size={17} /> Atrás</button>}
          <button type="submit" className={`${primary} grow sm:ml-auto sm:grow-0`} disabled={sending || (step === 2 && direct === null)}>
            {step < 2 ? <>{step === 0 ? "Personalizar diseño" : "Ver mi resumen"} <ArrowRight size={18} /></>
              : sending || direct === null ? <><Loader2 size={18} className="animate-spin" /> {sending ? "Enviando…" : "Preparando…"}</>
              : <><Send size={17} /> ¡Mandar mi máscara!</>}
          </button>
        </div>
      </form>
    </>
  );
}

function ModelRequest() {
  const slug = useSearchParams().get("modelo");
  const [request, setRequest] = useState(0);
  return (
    <MaskBuilder
      key={`${slug}-${request}`}
      initialModel={masks.find((mask) => mask.slug === slug)}
      onReset={() => setRequest((value) => value + 1)}
    />
  );
}

export function MaskConfigurator() {
  return (
    <section id="encargos" aria-labelledby="encargos-title" className="scroll-mt-20 border-y border-white/10 bg-[#171a1a]">
      <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 py-8 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-12">
        <Suspense fallback={<MaskBuilder />}>
          <ModelRequest />
        </Suspense>
      </div>
    </section>
  );
}
