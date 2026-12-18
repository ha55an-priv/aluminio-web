import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CatalogBreadcrumbs from "../../../components/CatalogBreadcrumbs";
import CatalogBrowser from "../../../components/CatalogBrowser";
import CatalogCategories from "../../../components/CatalogCategories";
import SiteIcon from "../../../components/SiteIcon";
import styles from "../../../components/Catalog.module.css";
import { CATALOG, PRODUCTS, getCategory } from "../../../lib/catalog";
import { SITE, getWhatsAppLink } from "../../../lib/site";

type Props = { params: Promise<{ lineSlug: string }> };

export function generateStaticParams() {
  return CATALOG.map(({ slug }) => ({ lineSlug: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).lineSlug);
  if (!category) return {};
  return { title: `${category.title} | ${SITE.name}`, description: category.description };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).lineSlug);
  if (!category) notFound();

  const products = PRODUCTS.filter((product) => product.categorySlug === category.slug);
  const inquiry = getWhatsAppLink(`Hola, ${SITE.name} Me gustaría consultar por ${category.title}. ¿Podrían indicarme las opciones y su disponibilidad?`);

  return (
    <>
      <section className={styles.intro}>
        <div className="site-container">
          <CatalogBreadcrumbs links={[{ href: "/productos", label: "Productos" }]} current={category.title} />
          <div className={styles.introGrid}>
            <div>
              {category.subtitle && <p className={styles.eyebrow}>{category.subtitle}</p>}
              <h1>{category.title}</h1>
              {category.description && <p>{category.description}</p>}
              {category.slug === "linea-25" && (
                <p>Tradicional: 1,2 mm. Ligera: 1,0 mm. Filtra por espesor o consulta las opciones de cada referencia.</p>
              )}
            </div>
            <a href={inquiry} className="button button-outline" target="_blank" rel="noopener noreferrer">
              <SiteIcon name="whatsapp" /> Consultar categoría
            </a>
          </div>
        </div>
      </section>
      <div className="site-container">
        <CatalogBrowser key={category.slug} products={products} navigation={<CatalogCategories active={category.slug} />} />
      </div>
    </>
  );
}
