"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { COLORS, inquiryFinishes, productThicknesses, productVariants, thicknessLabel, variantKey, type CatalogProduct, type ColorKey } from "../lib/catalog";
import { QUOTE_PATH, quoteWhatsAppLink, resolveQuoteLine, validQuantity } from "../lib/quote";
import { addToQuote } from "../lib/quote-store";
import SiteIcon from "./SiteIcon";
import styles from "./Quote.module.css";

export default function ProductQuoteForm({ product }: { product: CatalogProduct }) {
  const options = productVariants(product);
  const thicknesses = productThicknesses(product);
  const [thickness, setThickness] = useState(thicknesses.length === 1 ? thicknesses[0] : "");
  const matching = options.filter((variant) => (variant.thicknessMm ?? "") === thickness);
  const confirmedFinishes = matching.flatMap(({ color }) => color ? [color] : []);
  const pendingFinishes = thickness ? inquiryFinishes(product, thickness) : [];
  const needsFinish = confirmedFinishes.length > 0 && !matching.some((variant) => !variant.color);
  const [finish, setFinish] = useState<ColorKey | "">("");
  const color = finish || (needsFinish && confirmedFinishes.length === 1 ? confirmedFinishes[0] : undefined);
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const quantity = Number(form.get("quantity"));
    if (!validQuantity(quantity)) {
      setMessage("Introduce una cantidad entera y mayor que cero.");
      return;
    }
    const line = resolveQuoteLine({
      category: product.categorySlug, code: product.id,
      variant: variantKey({ color, thicknessMm: thickness || undefined }), quantity,
    });
    if (!line) {
      setMessage("Selecciona una opción registrada para esta referencia.");
      return;
    }
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter instanceof HTMLButtonElement && submitter.value === "whatsapp") {
      window.open(quoteWhatsAppLink([line]), "_blank", "noopener,noreferrer");
      return;
    }
    setMessage(addToQuote(line.selection)
      ? "Referencia añadida a tu cotización."
      : "No se pudo añadir esa cantidad a esta selección.");
  }

  return (
    <form className={styles.productForm} onSubmit={submit}>
      <h2>Prepara tu cotización</h2>
      {thicknesses.length > 1 && (
        <label htmlFor="quote-thickness">
          Espesor
          <select id="quote-thickness" required value={thickness} onChange={(event) => {
            setThickness(event.target.value);
            setFinish("");
            setMessage("");
          }}>
            <option value="">Selecciona el espesor</option>
            {thicknesses.map((value) => <option key={value} value={value}>{thicknessLabel(value)}</option>)}
          </select>
        </label>
      )}
      {thicknesses.length === 1 && <p className={styles.hint}>Espesor: {thicknessLabel(thicknesses[0])}</p>}
      {(pendingFinishes.length > 0 || confirmedFinishes.length > 1) && (
        <label htmlFor="quote-option">
          {pendingFinishes.length > 0 ? "Acabado (a confirmar con un asesor)" : "Acabado registrado"}
          <select id="quote-option" value={finish} required={needsFinish} onChange={(event) => {
            setFinish(event.target.value as ColorKey | "");
            setMessage("");
          }}>
            <option value="">{needsFinish ? "Selecciona el acabado" : "Sin preferencia"}</option>
            {confirmedFinishes.map((value) => <option key={value} value={value}>{COLORS[value]}</option>)}
            {pendingFinishes.map((value) => <option key={value} value={value}>{COLORS[value]} — a consultar</option>)}
          </select>
        </label>
      )}
      <label htmlFor="product-quantity">
        Cantidad solicitada{product.unit && ` (${product.unit.plural})`}
        <input id="product-quantity" name="quantity" type="number" inputMode="numeric" min={1} max={Number.MAX_SAFE_INTEGER} step={1} defaultValue={1} required onChange={() => setMessage("")} />
      </label>
      <p className={styles.hint}>El asesor confirmará disponibilidad y las especificaciones que no figuran en la ficha.</p>
      <div className={styles.actions}>
        <button type="submit" className="button button-primary">Añadir a mi cotización <SiteIcon name="arrow" /></button>
        <button type="submit" value="whatsapp" className="button button-outline"><SiteIcon name="whatsapp" /> Consultar sólo este producto</button>
      </div>
      <p className={styles.feedback} role="status">{message}</p>
      <Link className={styles.textLink} href={QUOTE_PATH}>Ver mi cotización <SiteIcon name="diagonal" /></Link>
    </form>
  );
}
