export const masks = [
  { slug: "mascara-negra", name: "Máscara negra", angle: 0 },
  { slug: "samurai", name: "Máscara samurái", angle: 0 },
  { slug: "casco-sci-fi", name: "Casco sci-fi", angle: 0 },
  { slug: "calavera", name: "Máscara calavera", angle: 0 },
  { slug: "halloween", name: "Máscara Halloween", angle: 0 },
  { slug: "oni", name: "Máscara Oni", angle: 0 },
  { slug: "guerrera", name: "Máscara guerrera", angle: 0 },
  { slug: "calavera-plateada", name: "Calavera plateada", angle: 0 },
  { slug: "tactica", name: "Máscara táctica", angle: 0 },
  { slug: "camuflaje", name: "Máscara de camuflaje", angle: 0 },
] as const;

export const masksPath = "/mascaras/";
export const maskHref = (slug: string) => `${masksPath}${slug}/`;
export const maskPoster = (slug: string) => `/images/mascaras/${slug}.webp`;
