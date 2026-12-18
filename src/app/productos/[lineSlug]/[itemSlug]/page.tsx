import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogBreadcrumbs from "../../../../components/CatalogBreadcrumbs";
import CatalogMedia from "../../../../components/CatalogMedia";
import ProductQuoteForm from "../../../../components/ProductQuoteForm";
import SiteIcon from "../../../../components/SiteIcon";
import styles from "../../../../components/Catalog.module.css";
import { getProduct, PRODUCTS, productVariants, variantLabel } from "../../../../lib/catalog";
import { getProductMedia } from "../../../../lib/catalog-media";
import { getWhatsAppLink, SITE } from "../../../../lib/site";

type Props = { params: Promise<{ lineSlug: string; itemSlug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map(({ categorySlug, id }) => ({ lineSlug: categorySlug, itemSlug: id.toLowerCase() }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lineSlug, itemSlug } = await params;
  const product = getProduct(lineSlug, itemSlug);
  if (!product) return {};
  return {
    title: `${product.name.trim()} · ${product.id} | ${SITE.name}`,
    description: product.description ?? `Consulta la referencia ${product.id} de ${product.categoryTitle} en el catálogo de ALUCENTER.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { lineSlug, itemSlug } = await params;
  const product = getProduct(lineSlug, itemSlug);
  if (!product) notFound();

  const { photos, drawings, render } = getProductMedia(product);
  const options = [...new Set(productVariants(product).map(variantLabel).filter(Boolean))];
  const mainImage = photos[0] ?? render;

  return (
    <article className={`site-container ${styles.detail}`}>
      <CatalogBreadcrumbs links={[
        { href: "/productos", label: "Productos" },
        { href: `/productos/${product.categorySlug}`, label: product.categoryTitle },
      ]} current={product.name} />
      <div className={styles.detailGrid}>
        <div className={styles.detailCopy}>
          <p className={styles.eyebrow}>{product.categoryTitle}</p>
          <h1>{product.name}</h1>
          <p className={styles.reference}>Referencia <strong>{product.id}</strong></p>
          {product.aliases?.length ? <p>También denominado: {product.aliases.join(", ")}</p> : null}
          {product.description && <p>{product.description}</p>}
          <dl className={styles.facts}>
            {options.length > 0 && (
              <div><dt>Opciones registradas</dt><dd>{options.join(" / ")}</dd></div>
            )}
            {product.specifications?.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
            {product.unit && <div><dt>Unidad de venta</dt><dd>{product.unit.singular}</dd></div>}
          </dl>
          {product.availability === "unavailable" ? (
            <>
              <p><strong className={styles.unavailable}>No disponible</strong></p>
              <p>
                <a className="button button-outline" href={getWhatsAppLink(`Hola, quisiera consultar por alternativas al ${product.name}.`)} target="_blank" rel="noopener noreferrer">
                  <SiteIcon name="whatsapp" /> Consultar alternativas
                </a>
              </p>
            </>
          ) : <ProductQuoteForm key={`${product.categorySlug}/${product.id}`} product={product} />}
        </div>
        <div className={styles.detailMedia}>
          <figure>
            <CatalogMedia image={mainImage} code={product.id} eager sizes="(max-width: 52rem) 100vw, 50vw" />
            {mainImage && (
              <figcaption className={styles.imageCaption}>
                {!photos[0] && (
                  <span>{render?.kind === "family"
                    ? "Render de familia · sin dimensiones exactas"
                    : render?.kind === "representative" ? "Render representativo del perfil" : "Render comercial del perfil"}</span>
                )}
                <a href={mainImage.src} target="_blank" rel="noopener noreferrer">Ampliar imagen (nueva pestaña)</a>
              </figcaption>
            )}
          </figure>
          {photos.length > 1 && (
            <section aria-label="Galería del producto">
              <ul className={styles.mediaGrid}>
                {photos.slice(1).map((image) => <li key={image.src}><CatalogMedia image={image} sizes="(max-width: 52rem) 50vw, 25vw" /></li>)}
              </ul>
            </section>
          )}
          {drawings.length > 0 && (
            <section aria-labelledby="drawings-heading" className={styles.drawings}>
              <h2 id="drawings-heading">Planos técnicos</h2>
              <ul className={styles.mediaGrid}>
                {drawings.map((image) => <li key={image.src}><a href={image.src}><CatalogMedia image={image} sizes="(max-width: 52rem) 50vw, 25vw" /></a></li>)}
              </ul>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
