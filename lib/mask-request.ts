import { contact } from "@/lib/site";

export const maskPlans = [
  { name: "A tu medida", price: 130, from: true },
  { name: "Con expositor", price: 200, from: false },
  { name: "Con gafas y malla", price: 250, from: true },
  { name: "Solo quiero un extra", price: null, from: false },
] as const;

export const extraColorPrice = 15;

export function colorPrice(colors: number, modelPrice: number | null = null) {
  const base = Math.max(maskPlans[0].price, modelPrice ?? 0);
  return base + Math.max(0, colors - 2) * extraColorPrice;
}

export function maskEstimate(plan: number, colors: number, modelPrice: number | null = null) {
  const { price, from } = maskPlans[plan];
  if (price === null) return "A consultar";
  const amount = plan === 0 ? colorPrice(colors, modelPrice) : price;
  return `${from ? "Desde " : ""}${amount} €`;
}

export async function hasMaskInbox() {
  // Netlify removes data-netlify when it registers the static form during deploy.
  const response = await fetch("/__forms.html", { signal: AbortSignal.timeout(6000) });
  if (!response.ok) return false;
  const doc = new DOMParser().parseFromString(await response.text(), "text/html");
  return Boolean(doc.querySelector('form[name="mascaras"]:not([data-netlify]) input[name="form-name"][value="mascaras"]'));
}

export async function sendMaskRequest(data: URLSearchParams) {
  const response = await fetch("/__forms.html", {
    method: "POST",
    body: data,
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error("No se pudo enviar la solicitud.");

  // A static host can serve the form definition instead of accepting the POST.
  if (/name=["']?mascaras\b/i.test(await response.text())) {
    throw new Error("Solicitud sin confirmar.");
  }
}

export function maskRequestEmail(data: URLSearchParams) {
  const body = [
    "Hola, La Fragua. Me gustaría pedir un presupuesto.",
    "",
    ...Array.from(data)
      .filter(([name, value]) => value && !["form-name", "bot-field", "subject"].includes(name))
      .map(([name, value]) => `${name === "name" ? "Nombre" : name}: ${value}`),
  ].join("\n");

  const href = `mailto:${contact.email}?subject=${encodeURIComponent("Presupuesto de máscara")}&body=${encodeURIComponent(body)}`;
  return { href, body };
}
