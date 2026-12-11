import type { Metadata } from "next";
import CatalogBreadcrumbs from "../../components/CatalogBreadcrumbs";
import CatalogBrowser from "../../components/CatalogBrowser";
import CatalogCategories from "../../components/CatalogCategories";
import styles from "../../components/Catalog.module.css";
import { CATALOG, PRODUCTS } from "../../lib/catalog";

export const metadata: Metadata = {
  title: "Catálogo de perfiles de aluminio y accesorios | ALUCENTER S.R.L.",
  description: "Explora perfiles, sistemas de vidrio y accesorios para carpintería de aluminio. Busca por referencia, categoría o acabado.",
};

export default function ProductosPage() {
  const categories = CATALOG.map(({ slug, title }) => ({ slug, title }));

  return (
    <>
      <section className={styles.intro}>
        <div className="site-container">
          <CatalogBreadcrumbs links={[{ href: "/", label: "Inicio" }]} current="Productos" />
          <div className={styles.introGrid}>
            <div>
              <p className={styles.eyebrow}>Catálogo comercial</p>
              <h1>Perfiles, sistemas<br /> y accesorios.</h1>
              <p>Encuentra la referencia que necesitas para carpintería de aluminio, construcción y sistemas de vidrio.</p>
            </div>
            <dl className={styles.catalogCount}>
              <div><dt>Referencias</dt><dd>{PRODUCTS.length}</dd></div>
              <div><dt>Categorías</dt><dd>{categories.length}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <div className="site-container">
        <CatalogBrowser products={PRODUCTS} categories={categories} navigation={<CatalogCategories />} />
      </div>
    </>
  );
}
