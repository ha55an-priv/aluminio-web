"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { productVariants, variantKey, variantLabel, type CatalogProduct } from "../lib/catalog";
import { QUOTE_PATH, quoteWhatsAppLink, resolveQuoteLine, validQuantity } from "../lib/quote";
import { addToQuote } from "../lib/quote-store";
import SiteIcon from "./SiteIcon";
import styles from "./Quote.module.css";

export default function ProductQuoteForm({ product }: { product: CatalogProduct }) {
  const options = productVariants(product);
  const hasThickness = options.some((item) => item.thicknessMm);
  const hasFinish = options.some((item) => item.color);
  const optionLabel = hasThickness && hasFinish ? "Espesor y acabado" : hasThickness ? "Espesor" : "Acabado registrado";
  const [option, setOption] = useState(options.length === 1 ? variantKey(options[0]) : "");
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
      category: product.categorySlug, code: product.id, variant: option, quantity,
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
      {options.length > 1 && (
        <label htmlFor="quote-option">
          {optionLabel}
          <select id="quote-option" value={option} required onChange={(event) => {
            setOption(event.target.value);
            setMessage("");
          }}>
            <option value="">Selecciona una opción</option>
            {options.map((variant) => <option key={variantKey(variant)} value={variantKey(variant)}>{variantLabel(variant)}</option>)}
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
