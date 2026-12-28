export const masks = [
  { slug: "mascara-negra", name: "Máscara negra", priceFrom: 100, angle: 0 },
  { slug: "samurai", name: "Máscara samurái", priceFrom: 130, angle: 0 },
  { slug: "casco-sci-fi", name: "Máscara Stormtrooper", priceFrom: 145, angle: 0 },
  { slug: "calavera", name: "Máscara calavera", priceFrom: 125, angle: 0 },
  { slug: "halloween", name: "Máscara Halloween", priceFrom: 145, angle: 0 },
  { slug: "oni", name: "Máscara Oni roja", priceFrom: 125, angle: 0 },
  { slug: "guerrera", name: "Máscara guerrera", priceFrom: 145, angle: 0 },
  { slug: "calavera-plateada", name: "Calavera plateada", priceFrom: 125, angle: 0 },
  { slug: "tactica", name: "Máscara táctica", priceFrom: 120, angle: 0 },
  { slug: "camuflaje", name: "Máscara de camuflaje", priceFrom: 145, angle: 0 },
  { slug: "espectro", name: "Máscara Espectro", priceFrom: null, angle: 0 },
  { slug: "obsidiana", name: "Máscara Obsidiana", priceFrom: null, angle: 0 },
  { slug: "insignia", name: "Máscara Insignia", priceFrom: null, angle: 0 },
  { slug: "master-chief-halo", name: "Master Chief - Halo", priceFrom: null, angle: 0 },
  { slug: "subzero-mortal-kombat", name: "SubZero - Mortal Kombat", priceFrom: null, angle: 0 },
  { slug: "scorpion", name: "Máscara Scorpion", priceFrom: null, angle: 0 },
  { slug: "hockey-viernes-13", name: "Máscara de hockey - Viernes 13", priceFrom: null, angle: 0 },
  { slug: "ghost-call-of-duty-estilizada", name: "Máscara Ghost Call of Duty estilizada", priceFrom: null, angle: 0 },
  { slug: "oni-militar", name: "Máscara Oni militar negra con colmillos dorados", priceFrom: null, angle: 0 },
  { slug: "casco-guerrero-calavera", name: "Casco Guerrero Calavera", priceFrom: null, angle: -1.52 },
  { slug: "mecatron", name: "Mecatron · Casco estilo Megatron", priceFrom: null, angle: -1.48 },
  { slug: "corso", name: "Máscara Corso", priceFrom: null, angle: -1.42 },
  { slug: "army-of-two", name: "Máscara Army of Two", priceFrom: null, angle: 0 },
  { slug: "fenrir", name: "Máscara Fenrir", priceFrom: null, angle: 0 },
  { slug: "ghost-blanca", name: "Máscara Ghost Blanca", priceFrom: null, angle: 0 },
] as const;

export type Mask = (typeof masks)[number];
export const masksPath = "/mascaras/";
export const maskHref = (slug: string) => `${masksPath}${slug}/`;
export const maskOrderHref = (slug: string) => `${masksPath}?modelo=${encodeURIComponent(slug)}#encargos`;
export const maskPoster = (slug: string) => `/images/mascaras/${slug}.webp`;
