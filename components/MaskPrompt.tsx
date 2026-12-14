"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

const prompt = `Genera una imagen realista de una máscara original para [airsoft / cosplay / decoración] que cubra [media cara / la cara completa].

Inspírate en [un Oni / un casco espartano / una calavera / un animal]. El estilo será [agresivo / elegante / táctico / misterioso]. Usa [colores] e incorpora [colmillos / cuernos / rejilla / símbolos].

Dale formas sólidas y detalles en relieve pensados para impresión 3D. Si es para airsoft, deja espacio para las gafas y añade una pequeña rejilla de ventilación.

Muestra el mismo diseño de frente y en tres cuartos, con fondo blanco, sin texto ni medidas.`;

export function MaskPrompt() {
  const [result, setResult] = useState<"idle" | "copied" | "error">("idle");
  return (
    <div className="mt-4">
      <blockquote className="select-all whitespace-pre-line border-l-2 border-ember-300 pl-4">{prompt}</blockquote>
      <button
        type="button"
        className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-ember-300 hover:text-ember-200"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(prompt);
            setResult("copied");
          } catch {
            setResult("error");
          }
        }}
      >
        {result === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span aria-live="polite">{result === "copied" ? "Texto copiado" : "Copiar texto"}</span>
      </button>
      {result === "error" && <p role="status">No se pudo copiar. Selecciona el texto y cópialo manualmente.</p>}
    </div>
  );
}
