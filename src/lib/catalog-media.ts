import type { CatalogProduct } from "./catalog";

type ProductVisual = {
  file: string;
  alt: string;
  width: number;
  height: number;
};

type ProductMedia = {
  photos?: readonly ProductVisual[];
  drawings?: readonly ProductVisual[];
};

export type CatalogRender = {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: "confirmed" | "representative" | "family";
};

const categoryCovers = {
  "linea-25": ["l25-01", "riel superior de Línea 25", "confirmed"],
  "linea-32": ["l32-02", "marco de Línea 32", "confirmed"],
  "linea-35": ["l35-01", "marco de Línea 35", "confirmed"],
  "box-de-ducha": ["box-01", "hoja de box", "confirmed"],
  templado: ["temp-01", "cabezal de templado", "representative"],
  rondones: ["redondo-cuarto", "perfiles rondón", "family"],
  "perfiles-complementarios": ["pc-12", "perfil bastidor", "confirmed"],
  tubos: ["tubo-cuadrado", "tubo cuadrado", "family"],
  "canales-angulares": ["canal", "canal en U", "family"],
} as const;

const confirmed = new Set([
  "l25-01", "l25-02", "l25-05", "l25-11", "l32-01", "l32-02",
  "l35-01", "l35-02", "l35-03", "l35-04", "l35-05", "l35-06", "pc-12", "box-01",
]);
const representative = new Set([
  "l25-03", "l25-04", "l25-06", "l25-07", "temp-01", "temp-02", "temp-03", "temp-04",
  "temp-05", "temp-07", "pc-01", "pc-02", "pc-03", "pc-04", "box-03", "rod-04",
]);

const line20References: Readonly<Partial<Record<string, string>>> = {
  "l20-01": "l25-01",
  "l20-02": "l25-02",
  "l20-03": "l25-03",
  "l20-04": "l25-04",
  "l20-06": "l25-06",
};

const gamePhoto = {
  src: "/images/catalogo/familias/juego-corredizo.webp",
  alt: "Foto referencial de un juego de ventana corrediza de aluminio",
  width: 548,
  height: 450,
};

const sharedPhotos: Readonly<Partial<Record<string, typeof gamePhoto>>> = {
  "l20-08": gamePhoto,
  "l25-08": gamePhoto,
  "temp-06": {
    src: "/images/catalogo/templado/juego-templado.webp",
    alt: "Foto referencial de una puerta corrediza de vidrio para Juego templado",
    width: 447,
    height: 447,
  },
};

function render(category: string, code: string, name: string, kind: CatalogRender["kind"]): CatalogRender {
  return {
    src: `/images/catalogo/${kind === "family" ? "familias" : category}/${code}.webp`,
    alt: `${kind === "family" ? "Render de la familia" : "Render de"} ${name}`,
    width: 1000,
    height: 1000,
    kind,
  };
}

export function getCategoryRender(slug: string) {
  const cover = categoryCovers[slug as keyof typeof categoryCovers];
  if (!cover) return;
  const [code, name, kind] = cover;
  return render(slug, code, name, kind);
}

function getProductRender(product: CatalogProduct) {
  const { categorySlug, id, name } = product;
  if (confirmed.has(id)) return render(categorySlug, id, name, "confirmed");
  if (id === "l20-05") return render(categorySlug, id, "referencia basado en el Enganche L25", "representative");
  const line20Reference = line20References[id];
  if (line20Reference) {
    return render("linea-25", line20Reference, `referencia para ${name}, basado en Línea 25`, "representative");
  }
  if (id === "l32-03") return render("linea-35", "l35-04", "referencia para Pilar TEE L32, basado en Línea 35", "representative");
  if (representative.has(id)) return render(categorySlug, id, name, "representative");
  if (categorySlug === "rondones") return getCategoryRender(categorySlug);
  if (categorySlug === "tubos") {
    if (/^tub-0[1-3]$/.test(id)) return render(categorySlug, "tubo-rectangular", "tubo rectangular", "family");
    if (/^tub-0[4-6]$/.test(id)) return render(categorySlug, "tubo-cuadrado", "tubo cuadrado", "family");
  }
  if (categorySlug === "canales-angulares") {
    const family = id.startsWith("ang-") ? "angular" : "canal";
    return render(categorySlug, family, family === "canal" ? "canal en U" : family, "family");
  }
}

// Agregar sólo archivos que existan en public/productos/<categoría>/<código en minúsculas>/.
// La primera foto es la portada; las siguientes aparecen en la galería.
const mediaByCategory: Readonly<Record<string, Readonly<Record<string, ProductMedia>>>> = {};

export function getProductMedia(product: CatalogProduct) {
  const code = product.id.toLowerCase();
  const media = mediaByCategory[product.categorySlug]?.[code];
  const base = `/productos/${product.categorySlug}/${code}`;
  const mediaPath = ({ file, ...image }: ProductVisual) => ({ ...image, src: `${base}/${file}` });
  const sharedPhoto = sharedPhotos[code];
  return {
    render: getProductRender(product),
    photos: sharedPhoto ? [sharedPhoto] : (media?.photos ?? []).map(mediaPath),
    drawings: (media?.drawings ?? []).map(mediaPath),
  };
}
