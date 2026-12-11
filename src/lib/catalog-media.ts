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

// Agregar sólo archivos que existan en public/productos/<categoría>/<código en minúsculas>/.
// La primera foto es la portada; las siguientes aparecen en la galería.
const mediaByCategory: Readonly<Record<string, Readonly<Record<string, ProductMedia>>>> = {};

export function getProductMedia(product: CatalogProduct) {
  const code = product.id.toLowerCase();
  const media = mediaByCategory[product.categorySlug]?.[code];
  const base = `/productos/${product.categorySlug}/${code}`;
  const mediaPath = ({ file, ...image }: ProductVisual) => ({ ...image, src: `${base}/${file}` });
  return {
    photos: (media?.photos ?? []).map(mediaPath),
    drawings: (media?.drawings ?? []).map(mediaPath),
  };
}
