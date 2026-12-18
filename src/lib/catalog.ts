// src/lib/catalog.ts

export type ColorKey = "champan" | "negro" | "blanco" | "madera" | "Transparente" | "mate";



export const COLORS: Record<ColorKey, string> = {
  champan: "Champán / Natural",
  negro: "Negro",
  blanco: "Blanco",
  madera: "Madera",
  Transparente: "Transparente",
  mate: "Mate",
};

export type ProductVariant = {
  color?: ColorKey;
  thicknessMm?: string;
};

export type CatalogItem = {
  id: string;             // Ej: "l25-01"
  name: string;           // Ej: "Riel superior L25"
  colors: ColorKey[];     // Ej: ["champan", "negro", "blanco"]
  variants?: readonly ProductVariant[];
  aliases?: readonly string[];
  availability?: "unavailable";
  description?: string;
  specifications?: readonly { label: string; value: string }[];
  unit?: { singular: string; plural: string };
};

export type CatalogLine = {
  slug: string;           // Ej: "linea-25"
  title: string;          // Ej: "Línea 25"
  subtitle?: string;      // Ej: "Carpintería / corrediza"
  description?: string;   // Ej: "Sistema reforzado de alta demanda..."
  items: CatalogItem[];
};

const item = (id: string, name: string): CatalogItem => ({ id, name, colors: [] });
const line25 = (id: string, name: string, traditionalOnly = false): CatalogItem => ({
  id,
  name,
  colors: traditionalOnly ? [] : ["champan", "negro", "blanco", "madera"],
  variants: traditionalOnly ? [{ thicknessMm: "1.2" }] : [{ thicknessMm: "1.2" }, { thicknessMm: "1.0" }],
});

export const catalog: CatalogLine[] = [
  {
    slug: "linea-20",
    title: "Línea 20",
    subtitle: "Carpintería de Aluminio",
    description: "Sistema corredizo estándar para soluciones residenciales prácticas.",
    items: [
      { ...item("l20-01", "Riel superior L20"), availability: "unavailable" },
      { ...item("l20-02", "Riel inferior L20"), availability: "unavailable" },
      { ...item("l20-03", "Jamba L20"), availability: "unavailable" },
      { id: "l20-04", name: "Pierna L20", colors: ["champan"], availability: "unavailable" },
      { ...item("l20-05", "Enganche L20"), availability: "unavailable" },
      { ...item("l20-06", "Zócalo L20"), availability: "unavailable" },
      item("l20-07", "Enganche reforzado L20"),
      { ...item("l20-08", "Juego L20"), availability: "unavailable" },
    ],
  },
  {
    slug: "linea-25",
    title: "Línea 25",
    subtitle: "Carpintería de Aluminio",
    description: "Sistema de perfiles de aluminio para carpintería corrediza.",
    items: [
      line25("l25-01", "Riel superior L25"),
      line25("l25-02", "Riel inferior L25"),
      line25("l25-03", "Jamba L25"),
      line25("l25-04", "Pierna L25"),
      { ...line25("l25-05", "Enganche L25"), aliases: ["Gancho L25"] },
      line25("l25-06", "Zócalo L25"),
      line25("l25-07", "Cabezal L25"),
      line25("l25-08", "Juego L25"),
      line25("l25-09", "Enganche mejorado L25", true),
      line25("l25-10", "Encuentro L25", true),
      line25("l25-11", "División L25", true),
    ],
  },
  {
    slug: "linea-32", title: "Línea 32", items: [
      item("l32-01", "Junquillo L32"), item("l32-02", "Marco L32"), item("l32-03", "Pilar TEE L32"),
    ],
  },
  {
    slug: "linea-35", title: "Línea 35", items: [
      item("l35-01", "Marco L35"), item("l35-02", "Hoja L35"), item("l35-03", "División L35"),
      item("l35-04", "Pilar TEE L35"), item("l35-05", "Junquillo L35"), item("l35-06", "Revestimiento"),
    ],
  },
  {
    slug: "rondones", title: "Rondones", items: [
      item("rod-01", "Rondón 66"), item("rod-02", "Rondón 38"), item("rod-03", "Rondón 25"), item("rod-04", "Octavo rondón"),
    ],
  },
  {
    slug: "tubos",
    title: "Tubos",
    subtitle: "Perfiles Estructurales",
    description: "Perfiles tubulares cuadrados y rectangulares para construcción y herrería fina.",
    items: [
      { id: "tub-01", name: "Tubo 60 × 30", colors: ["champan", "negro", "blanco", "madera"] },
      { id: "tub-02", name: "Tubo 50 × 25", colors: ["champan", "negro", "blanco", "madera"] },
      { id: "tub-03", name: "Tubo 40 × 80", colors: ["champan", "negro", "blanco", "madera"] },
      { id: "tub-04", name: "Tubo 40 × 40", colors: ["champan", "negro", "blanco"] },
      { id: "tub-05", name: "Tubo 30 × 30", colors: ["champan", "negro", "blanco"] },
      { id: "tub-06", name: "Tubo 25 × 25", colors: ["champan"] },

    ],
  },
  {
    slug: "templado",
    title: "Templado",
    subtitle: "Sistemas para Vidrio",
    description: "Perfiles especializados para la instalación de vidrios templados y fijos.",
    items: [
      { id: "temp-01", name: "Cabezal", colors: ["champan", "negro", "blanco"] },
      { id: "temp-02", name: "Tapa Cabezal", colors: ["champan", "negro", "blanco"] },
      { id: "temp-03", name: "Trillo", colors: ["champan", "negro", "blanco"] },
      { id: "temp-04", name: "Vedapre U", colors: ["champan", "negro", "blanco", "madera"] },
      { id: "temp-05", name: "Vedapre H", colors: ["champan", "negro", "blanco", "madera"] },
      { id: "temp-06", name: "Juego Templado", colors: ["champan", "negro", "blanco"] },
      item("temp-07", "Tapa trillo"),
    ],
  },
  {
    slug: "box-de-ducha",
    title: "Box de Ducha",
    subtitle: "Sistemas para Baños",
    description: "Perfiles livianos y estéticos diseñados específicamente para áreas húmedas.",
    items: [
      { id: "box-01", name: "Hoja de Box", colors: ["champan"] },
      { id: "box-02", name: "División de box", colors: ["champan"] },
      { id: "box-03", name: "Jamba de Box", colors: ["champan"] },
      { id: "box-04", name: "Riel Superior de Box", colors: ["champan"] },
      item("box-05", "Riel inferior de box"),
    ],
  },
  {
    slug: "canales-angulares", title: "Canales y angulares", items: [
      item("can-01", "Canal 10 × 13"), item("can-02", "Canal 13 × 20"),
      item("can-03", "Canal 15 × 15"), item("can-04", "Canal 15 × 25"),
      item("can-05", "Canal 15 × 17"), item("can-06", "Canal 15 × 20"),
      item("ang-01", "Angular 13 × 13"), item("ang-02", "Angular 17 × 23"),
      item("ang-03", "Angular 23 × 23"), item("ang-04", "Angular 15 × 15"),
    ],
  },
  {
    slug: "perfiles-complementarios", title: "Perfiles complementarios", items: [
      item("pc-01", "Porta felpa"), item("pc-02", "Porta felpa pequeño"),
      item("pc-03", "Pierna 4000"), item("pc-04", "Zócalo 4000"),
      item("pc-05", "Mallero"), item("pc-06", "Mallero L20"), item("pc-07", "Tapa canto 15 mm"),
      item("pc-08", "Riel superior para mueble MEL 15"), item("pc-09", "Riel inferior para mueble MEL 15"),
      item("pc-10", "Jalador de cajón F15"), item("pc-11", "Jalador corredero para mueble"),
      item("pc-12", "Perfil bastidor 15 mm"), item("pc-13", "Canal LED para empotrar"),
      item("pc-14", "Canal LED para sobreponer"), item("pc-15", "Protector de grada"),
      item("pc-16", "Perfil H embellecedor"),
    ],
  },
{
  slug: "accesorios",
  title: "Accesorios y otros productos",
  subtitle: "Componentes Técnicos",
  description: "Ruedas, brazos y sistemas de cierre para todas las líneas.",
  items: [
    { id: "ACC-R20", name: "Ruedas Línea 20", colors: ["champan"] },
    { id: "ACC-R25", name: "Ruedas Línea 25", colors: ["champan"] },
    { id: "ACC-R4000", name: "Ruedas Línea 4000", colors: ["champan"] },
    { id: "ACC-RtempS", name: "Ruedas de templado Simple", colors: ["champan"] },
    { id: "ACC-RtempD", name: "Ruedas de templado Doble", colors: ["champan"] },
    { id: "ACC-RBOx", name: "Ruedas de box", colors: ["champan"] },
    { id: "ACC-B30", name: "Brazo Proyectante de 30", colors: ["champan"] },
    { id: "ACC-B40", name: "Brazo Proyectante de 40", colors: ["champan"] },
    { id: "ACC-B65", name: "Brazo Proyectante de 65", colors: ["champan"] },
    { id: "ACC-B40M", name: "Brazo proyectante de 40 metálico", colors: ["champan"] },
    { id: "ACC-B60M", name: "Brazo proyectante de 60 metálico", colors: ["champan"] },
    { id: "ACC-SIL", name: "Siliconas", colors: ["champan", "negro", "blanco", "Transparente", "mate"] },
    { id: "ACC-FEL20", name: "Felpa L20", colors: ["negro"] },
    { id: "ACC-FEL25", name: "Felpa L25", colors: ["negro"] },
    { id: "ACC-BUR20", name: "Burlete L20", colors: ["negro"] },
    { id: "ACC-BUR25", name: "Burlete L25", colors: ["negro"] },
    { id: "ACC-BURColaRata", name: "Burlete Cola de Rata", colors: ["negro"] },
    { id: "ACC-Bis", name: "Bisagras", colors: ["champan", "negro"] },
    { id: "ACC-Jal", name: "Jaladores de aluminio", colors: ["champan", "negro", "blanco"] },
    { id: "ACC-JalPlast", name: "Jaladores de plástico", colors: ["negro", "mate"] },
    item("acc-tirador", "Tirador"),
    item("acc-panel", "Panel de aluminio"), item("acc-panel-madera", "Panel de aluminio madera"),
    item("acc-jal-vidrio-p", "Jaladores de vidrio templado pequeños"),
    item("acc-jal-vidrio-l", "Jaladores de vidrio templado largos"),
    item("acc-jal-box-vidrio", "Jaladores para box y vidrio templado"),
    item("acc-jal-circular", "Jaladores circulares para box"),
    item("acc-cinta-p", "Cinta doble contacto pequeña"), item("acc-cinta-g", "Cinta doble contacto grande"),
    item("acc-picos", "Picos"), item("acc-seg-canoa", "Seguros canoa"), item("acc-tesadores", "Tesadores"),
    item("acc-ruedas-templado", "Ruedas de templado"),
    item("acc-celosia-2", "Celosías de 2 aspas"), item("acc-celosia-3", "Celosías de 3 aspas"),
    item("acc-celosia-4", "Celosías de 4 aspas"), item("acc-celosia-5", "Celosías de 5 aspas"),
    item("acc-felpa-metro", "Felpa por metro de 20/25"),
    item("acc-bur25-4", "Burlete L25 de 4 mm"), item("acc-bur25-6", "Burlete L25 de 6 mm"),
    item("acc-bur20-metro", "Burlete por metro L20"), item("acc-bur25-metro", "Burlete por metro L25"),
    item("acc-bur25-metro-6", "Burlete por metro L25 de 6 mm"),

  ],
  },
  {
    slug: "chapas-cerraduras",
    title: "Chapas, cerraduras y herrajes",
    subtitle: "Seguridad",
    description: "Sistemas de seguridad especializados para perfiles de aluminio.",
    items: [
      { id: "CH-L35", name: "Chapas L35", colors: ["champan"] },
      { id: "CH-PICO", name: "Chapas Pico Loro", colors: ["champan", "blanco", "negro"] },
      { id: "CH-COR", name: "Chapa Corredera", colors: ["champan", "negro"] },
      item("ch-l25", "Chapas L25"), item("ch-boton", "Chapa botón-paleta"),
      item("ch-zocalo-sup", "Zócalo superior"), item("ch-zocalo-inf", "Zócalo inferior"),
      item("ch-buchata", "Buchata"), item("ch-pivote", "Pivote loco"), item("ch-batiente", "Chapa batiente"),
      item("ch-cc-vv", "Contrachapa corredera vidrio-vidrio"), item("ch-cc-vm", "Contrachapa corredera vidrio-muro"),
      item("ch-cb-vv", "Contrachapa batiente vidrio-vidrio"), item("ch-cb-vm", "Contrachapa batiente vidrio-muro"),
      item("ch-seg-ventana", "Seguro de ventana vidrio-vidrio"),
    ],
  }
  
];
export const CATALOG: CatalogLine[] = catalog;

export type CatalogProduct = CatalogItem & { categorySlug: string; categoryTitle: string };

export const PRODUCTS: CatalogProduct[] = CATALOG.flatMap((line) =>
  line.items.map((item) => ({ ...item, categorySlug: line.slug, categoryTitle: line.title })),
);

export function getCategory(slug: string) {
  return CATALOG.find((line) => line.slug === slug.trim().toLowerCase());
}

export function getProduct(categorySlug: string, code: string) {
  const category = categorySlug.trim().toLowerCase();
  const id = code.trim().toLowerCase();
  return PRODUCTS.find((product) => product.categorySlug === category && product.id.toLowerCase() === id);
}

export function productHref(product: CatalogProduct) {
  return `/productos/${product.categorySlug}/${product.id.toLowerCase()}`;
}

export function productVariants(product: CatalogProduct): readonly ProductVariant[] {
  if (product.variants?.length) return product.variants;
  return product.colors.length ? product.colors.map((color) => ({ color })) : [{}];
}

export function variantKey(variant: ProductVariant) {
  return JSON.stringify([variant.color ?? null, variant.thicknessMm ?? null]);
}

export function thicknessLabel(mm: string) {
  return `${mm.replace(".", ",")} mm`;
}

export function productThicknesses(product: CatalogProduct) {
  return [...new Set(productVariants(product).flatMap(({ thicknessMm }) => thicknessMm ? [thicknessMm] : []))];
}

export function inquiryFinishes(product: CatalogProduct, thicknessMm: string) {
  const options = productVariants(product).filter((variant) => variant.thicknessMm === thicknessMm);
  if (!options.some((variant) => !variant.color)) return [];
  return product.colors.filter((color) => !options.some((variant) => variant.color === color));
}

export function variantLabel(variant: ProductVariant) {
  return [
    variant.color && COLORS[variant.color],
    variant.thicknessMm && thicknessLabel(variant.thicknessMm),
  ].filter(Boolean).join(" · ");
}
