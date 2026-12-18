"use client";

import { useState } from "react";
import Link from "next/link";
import { COLORS, productHref, thicknessLabel } from "../lib/catalog";
import { quoteKey, quoteWhatsAppLink, validQuantity, type QuoteLine } from "../lib/quote";
import { clearQuote, removeFromQuote, updateQuoteQuantity, useQuote } from "../lib/quote-store";
import SiteIcon from "./SiteIcon";
import styles from "./Quote.module.css";

function QuoteRow({ line, index }: { line: QuoteLine; index: number }) {
  const { selection, product, variant } = line;
  const key = quoteKey(selection);
  const [draft, setDraft] = useState<string | null>(null);
  const invalid = draft !== null && !validQuantity(Number(draft));
  const inputId = `quote-quantity-${index}`;

  return (
    <li className={styles.row}>
      <div className={styles.rowProduct}>
        <p>{product.categoryTitle} · <span>{product.id}</span></p>
        <Link href={productHref(product)}>{product.name}</Link>
        {product.availability === "unavailable" && <p>No disponible · consultar alternativa</p>}
        {variant.color && <p>Acabado{line.finishUnconfirmed ? " a consultar" : ""}: {COLORS[variant.color]}</p>}
        {variant.thicknessMm && <p>Espesor: {thicknessLabel(variant.thicknessMm)}</p>}
        {line.thicknessUnconfirmed && <p>Espesor: por confirmar</p>}
      </div>
      <div className={styles.quantity}>
        <label htmlFor={inputId}>Cantidad{product.unit && ` (${product.unit.plural})`}</label>
        <input
          id={inputId}
          type="number"
          inputMode="numeric"
          min={1}
          max={Number.MAX_SAFE_INTEGER}
          step={1}
          value={draft ?? selection.quantity}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? `${inputId}-error` : undefined}
          onChange={(event) => {
            setDraft(event.target.value);
            updateQuoteQuantity(key, event.target.valueAsNumber);
          }}
          onBlur={() => setDraft(null)}
        />
        {invalid && <p id={`${inputId}-error`} className={styles.hint}>Usa un entero mayor que cero. Se conserva la última cantidad válida.</p>}
      </div>
      <button type="button" className={styles.textLink} aria-label={`Eliminar ${product.name.trim()}${variant.color ? ` — ${COLORS[variant.color]}` : ""}${variant.thicknessMm ? ` — ${thicknessLabel(variant.thicknessMm)}` : ""}`} onClick={() => removeFromQuote(key)}>
        Eliminar
      </button>
    </li>
  );
}

export default function QuoteList() {
  const { lines, ready } = useQuote();

  if (!ready) {
    return <p className={styles.listStatus} role="status">Cargando tu cotización…</p>;
  }
  if (!lines.length) {
    return (
      <div className={styles.empty}>
        <h2>Tu cotización está vacía</h2>
        <p>Elige una referencia del catálogo y añade la cantidad que necesitas.</p>
        <Link className="button button-primary" href="/productos">Explorar catálogo <SiteIcon name="arrow" /></Link>
      </div>
    );
  }

  return (
    <div className={styles.listLayout}>
      <section aria-labelledby="selected-heading">
        <div className={styles.listHeading}>
          <h2 id="selected-heading">Productos seleccionados</h2>
          <button type="button" className={styles.textLink} onClick={clearQuote}>Vaciar lista</button>
        </div>
        <ul className={styles.rows}>
          {lines.map((line, index) => <QuoteRow key={quoteKey(line.selection)} line={line} index={index} />)}
        </ul>
        <Link className={styles.textLink} href="/productos">Seguir explorando <SiteIcon name="arrow" /></Link>
      </section>
      <aside className={styles.summary} aria-labelledby="summary-heading">
        <p className="section-label">Atención comercial</p>
        <h2 id="summary-heading">Envía tu solicitud</h2>
        <p role="status">{lines.length} {lines.length === 1 ? "selección" : "selecciones"} en tu lista.</p>
        <p>Al abrir WhatsApp podrás revisar el mensaje completo y confirmar su envío.</p>
        <a className="button button-primary" href={quoteWhatsAppLink(lines)} target="_blank" rel="noopener noreferrer">
          <SiteIcon name="whatsapp" /> Abrir WhatsApp
        </a>
      </aside>
    </div>
  );
}
