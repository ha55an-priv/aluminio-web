import {
  COLORS, getProduct, inquiryFinishes, productThicknesses, productVariants, thicknessLabel, variantKey,
  type CatalogProduct, type ProductVariant,
} from "./catalog";
import { getWhatsAppLink, SITE } from "./site";

export type QuoteSelection = {
  category: string;
  code: string;
  variant: string;
  quantity: number;
};

export type QuoteLine = {
  selection: QuoteSelection;
  product: CatalogProduct;
  variant: ProductVariant;
  finishUnconfirmed: boolean;
  thicknessUnconfirmed: boolean;
};

export const QUOTE_PATH = "/cotizacion";

export function validQuantity(quantity: number) {
  return Number.isSafeInteger(quantity) && quantity > 0;
}

export function quoteKey({ category, code, variant }: QuoteSelection) {
  return JSON.stringify([category, code, variant]);
}

export function resolveQuoteLine(value: unknown, allowLegacy = false): QuoteLine | null {
  if (typeof value !== "object" || value === null) return null;
  const { category, code, variant, quantity } = value as Partial<QuoteSelection>;
  if (typeof category !== "string" || typeof code !== "string" || typeof variant !== "string" ||
      typeof quantity !== "number" || !validQuantity(quantity)) return null;

  const product = getProduct(category, code);
  if (!product || (!allowLegacy && product.availability === "unavailable")) return null;
  const options = productVariants(product);
  const confirmed = options.find((option) => variantKey(option) === variant);
  const inquiry = productThicknesses(product).flatMap((thicknessMm) =>
    inquiryFinishes(product, thicknessMm).map((color) => ({ color, thicknessMm })),
  ).find((option) => variantKey(option) === variant);
  // Las listas guardadas antes de registrar espesores no tenían ese dato.
  const legacy = allowLegacy && product.categorySlug === "linea-25"
    ? product.colors.map((color) => ({ color })).find((option) => variantKey(option) === variant)
    : undefined;
  const resolved = confirmed ?? inquiry ?? legacy;
  if (!resolved) return null;

  return {
    selection: { category: product.categorySlug, code: product.id, variant, quantity },
    product,
    variant: resolved,
    finishUnconfirmed: !confirmed && Boolean(inquiry ?? legacy),
    thicknessUnconfirmed: Boolean(legacy),
  };
}

export function decodeQuote(raw: string): QuoteLine[] {
  let saved: unknown;
  try {
    saved = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(saved)) return [];

  const lines = new Map<string, QuoteLine>();
  for (const value of saved) {
    const line = resolveQuoteLine(value, true);
    if (!line) continue;
    const key = quoteKey(line.selection);
    const existing = lines.get(key);
    if (!existing) {
      lines.set(key, line);
    } else {
      const total = existing.selection.quantity + line.selection.quantity;
      if (validQuantity(total)) existing.selection.quantity = total;
    }
  }
  return [...lines.values()];
}

export function quoteWhatsAppLink(lines: readonly QuoteLine[]) {
  const items = lines.map(({ product, selection, variant, finishUnconfirmed, thicknessUnconfirmed }, index) => {
    const { quantity } = selection;
    const unit = product.unit && (quantity === 1 ? product.unit.singular : product.unit.plural);
    return [
      `${index + 1}. ${product.name.trim()} — ${product.categoryTitle}`,
      `Código: ${product.id}`,
      product.availability === "unavailable" && "No disponible: consultar alternativa",
      variant.thicknessMm && `Espesor: ${thicknessLabel(variant.thicknessMm)}`,
      thicknessUnconfirmed && "Espesor: por confirmar",
      variant.color && `Acabado${finishUnconfirmed ? " a consultar" : ""}: ${COLORS[variant.color]}`,
      `Cantidad solicitada: ${quantity}${unit ? ` ${unit}` : ""}`,
    ].filter(Boolean).join("\n");
  });

  return getWhatsAppLink([
    `Hola, ${SITE.name}`,
    "Me gustaría solicitar una cotización de los siguientes productos:",
    ...items,
    "Quedo atento a su cotización y disponibilidad. Gracias.",
  ].join("\n\n"));
}
