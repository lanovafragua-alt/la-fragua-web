"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

const prompt = `Genera una imagen realista de una máscara original para [airsoft / cosplay / decoración], que cubra [media cara / la cara completa].

Quiero que se inspire en [un Oni / un casco espartano / una calavera / un animal] y tenga un estilo [agresivo / elegante / táctico / misterioso].

Usa [colores] e incorpora [colmillos / cuernos / rejilla / símbolos].

Dale formas sólidas y no demasiado complejas y detalles en relieve pensados para impresión 3D. Si es para airsoft, deja espacio para las gafas y añade una pequeña rejilla de ventilación.

Muestra el mismo diseño de frente y en tres cuartos, con fondo blanco, sin texto ni medidas.`;

export function MaskPrompt() {
  const [result, setResult] = useState<"idle" | "copied" | "error">("idle");
  const preview = useRef<HTMLDetailsElement>(null);
  return (
    <div className="border-l-2 border-ember-300 pl-4 text-sm leading-6 text-zinc-300">
      <h3 className="text-base font-semibold text-bone">¡Vamos a diseñar tu máscara!</h3>
      <ol className="mt-2 list-decimal space-y-1 pl-4 marker:font-semibold marker:text-ember-300">
        <li>Copia el prompt de abajo.</li>
        <li>Pégalo en <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-semibold text-ember-300 underline underline-offset-2">ChatGPT<ArrowUpRight size={14} aria-hidden="true" /></a>, cambia las opciones entre corchetes o añade las tuyas y envíalo.</li>
        <li>Guarda la imagen que más te guste y súbela aquí. Veremos cómo adaptarla a tu cara.</li>
      </ol>
      <button
        type="button"
        className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-ember-300/50 px-3 font-semibold text-ember-300 hover:text-ember-200"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(prompt);
            setResult("copied");
          } catch {
            if (preview.current) preview.current.open = true;
            setResult("error");
          }
        }}
      >
        {result === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span aria-live="polite">{result === "copied" ? "Prompt copiado" : "Copiar prompt"}</span>
      </button>
      {result === "error" && <p role="status">No se pudo copiar. Selecciona el texto y cópialo manualmente.</p>}
      <details ref={preview}>
        <summary className="w-fit cursor-pointer py-2 hover:text-bone">Ver el texto</summary>
        <blockquote className="select-all whitespace-pre-line">{prompt}</blockquote>
      </details>
    </div>
  );
}
