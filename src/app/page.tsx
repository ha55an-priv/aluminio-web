import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import CategoryGlyph from "../components/CategoryGlyph";
import SiteIcon from "../components/SiteIcon";
import { CATALOG, getProduct } from "../lib/catalog";
import { getCategoryRender, getProductMedia } from "../lib/catalog-media";
import { SITE, getWhatsAppLink } from "../lib/site";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Perfiles de aluminio y accesorios en Cochabamba | ALUCENTER S.R.L.",
  description: "Importadora de perfiles de aluminio, Línea 25 y accesorios para carpintería, construcción y sistemas de vidrio. Explora el catálogo y cotiza con ALUCENTER.",
};

const trust = [
  { title: "13 años", detail: "De trayectoria en Cochabamba" },
  { title: "Importación directa", detail: "Perfiles de aluminio y accesorios" },
  { title: "Variedad de productos", detail: `${CATALOG.length} categorías para distintos usos` },
  { title: "Atención especializada", detail: "Asesoramiento para tu compra" },
];

const categoryCopy: Record<string, string> = {
  "linea-25": "Perfiles para sistemas corredizos. Dos alternativas de espesor según las necesidades de tu proyecto.",
  "linea-20": "Perfiles para carpintería corrediza.",
  tubos: "Perfiles tubulares cuadrados y rectangulares.",
  templado: "Perfiles para vidrio fijo y templado.",
  "box-de-ducha": "Perfiles y componentes para mamparas de baño.",
  accesorios: "Ruedas, brazos, felpas, burletes y más.",
  "chapas-cerraduras": "Opciones de cierre para carpintería de aluminio.",
};

const thicknesses = [
  { value: "1,2", description: "Mayor espesor para quienes priorizan las características técnicas del material." },
  { value: "1,0", description: "Alternativa competitiva para optimizar el presupuesto de tu proyecto." },
];

const advantages = [
  { title: "Abastecimiento especializado", description: "Importamos perfiles y accesorios para distintos sistemas de carpintería, vidrio y construcción." },
  { title: "Alternativas para cada presupuesto", description: "Te orientamos en la selección de líneas y componentes según lo que necesita tu proyecto." },
  { title: "Atención comercial directa", description: "Acompañamos a talleres, constructoras, distribuidores, profesionales y particulares." },
];

// Incorporar aquí únicamente fotografías empresariales verificadas y autorizadas.
const businessGallery: { src: string; alt: string; width: number; height: number }[] = [];

const homeCategories = [
  ...CATALOG.filter(({ slug }) => slug === "linea-25"),
  ...CATALOG.filter(({ slug }) => slug !== "linea-25" && slug in categoryCopy),
];

const heroProducts = [
  ["linea-25", "l25-01"], ["linea-25", "l25-02"],
  ["box-de-ducha", "box-01"], ["perfiles-complementarios", "pc-12"],
];

export default function HomePage() {
  const whatsapp = getWhatsAppLink();

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={`section-label ${styles.kicker}`}>Importación directa · {SITE.city}, {SITE.country}</p>
          <h1 id="home-title">La calidad que tu trabajo merece.</h1>
          <p className={styles.heroIntro}>
            Importadores de perfiles de aluminio y accesorios para profesionales de la carpintería, la construcción y los sistemas de vidrio.
          </p>
          <div className={styles.actions}>
            <Link href="/productos" className="button button-primary">Explorar catálogo <SiteIcon name="arrow" /></Link>
            <a href={whatsapp} className="button button-outline" target="_blank" rel="noopener noreferrer">
              <SiteIcon name="whatsapp" /> Solicitar cotización
            </a>
          </div>
          <p className={styles.heroNote}>13 años de trayectoria en {SITE.city}.</p>
        </div>
        <figure className={styles.heroVisual}>
          <div className={styles.heroMosaic}>
            {heroProducts.map(([category, code], index) => {
              const product = getProduct(category, code);
              const image = product && getProductMedia(product).render;
              return image && (
                <div className={styles.heroTile} key={code}>
                  <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
                    sizes="(max-width: 55rem) 50vw, 25vw" preload={index === 0} />
                </div>
              );
            })}
          </div>
          <figcaption className={styles.figureCaption}>Renders comerciales · perfiles de aluminio</figcaption>
        </figure>
      </section>

      <section className={styles.trust} aria-label="El respaldo de ALUCENTER">
        <ul className={`site-container ${styles.trustList}`}>
          {trust.map(({ title, detail }) => (
            <li key={title}><strong>{title}</strong><p>{detail}</p></li>
          ))}
        </ul>
      </section>

      <section className={`site-container ${styles.section}`} aria-labelledby="category-heading">
        <div className={styles.sectionHeader}>
          <div>
            <p className={`section-label ${styles.kicker}`}>Catálogo comercial</p>
            <h2 id="category-heading">Perfiles, sistemas y accesorios.</h2>
          </div>
          <Link className={styles.textLink} href="/productos">Ver catálogo completo <SiteIcon name="arrow" /></Link>
        </div>
        <ul className={styles.categoryGrid}>
          {homeCategories.map(({ slug, title, description }, index) => {
            const cover = getCategoryRender(slug);
            return (
            <li key={slug} className={slug === "linea-25" ? styles.featuredCategory : undefined}>
              <Link href={`/productos/${slug}`} className={styles.categoryLink}>
                <span className={styles.categoryIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.glyph}>
                  {cover ? <Image src={cover.src} alt="" width={cover.width} height={cover.height}
                    sizes={slug === "linea-25" ? "210px" : "70px"} /> : <CategoryGlyph slug={slug} />}
                </div>
                <div className={styles.categoryCopy}>
                  <h3>{title}</h3>
                  <p>{categoryCopy[slug] ?? description}</p>
                </div>
                <SiteIcon className={styles.categoryArrow} name="diagonal" />
              </Link>
            </li>
            );
          })}
        </ul>
      </section>

      <section className={`on-dark ${styles.section}`} aria-labelledby="linea-heading">
        <div className={`site-container ${styles.lineSection}`}>
          <div className={styles.lineCopy}>
            <p className={`section-label ${styles.kicker}`}>Carpintería de aluminio · Línea 25</p>
            <h2 id="linea-heading">Dos espesores. Diferentes presupuestos. El mismo respaldo ALUCENTER.</h2>
            <Link className={styles.textLink} href="/productos/linea-25">Explorar Línea 25 <SiteIcon name="arrow" /></Link>
          </div>
          <div>
            <ul className={styles.thicknessList}>
              {thicknesses.map(({ value, description }) => (
                <li key={value}>
                  <h3>{value} <span>mm</span></h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
            <p className={styles.lineNote}>Espesores nominales de la línea. Consulta las opciones de cada referencia.</p>
          </div>
        </div>
      </section>

      <section className={`site-container ${styles.section} ${styles.advantages}`} aria-labelledby="advantages-heading">
        <div>
          <p className={`section-label ${styles.kicker}`}>Experiencia en el sector</p>
          <h2 id="advantages-heading">Un proveedor para tu próximo proyecto.</h2>
          <Link className={styles.textLink} href="/aplicaciones">Ver aplicaciones <SiteIcon name="arrow" /></Link>
        </div>
        <ul>
          {advantages.map(({ title, description }, index) => (
            <li key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </section>

      {businessGallery.length > 0 && (
        <section className={`site-container ${styles.section}`} aria-labelledby="gallery-heading">
          <h2 id="gallery-heading">ALUCENTER de cerca</h2>
          <ul className={styles.gallery}>
            {businessGallery.map(({ src, alt, width, height }) => (
              <li key={src}>
                <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 42rem) 100vw, 33vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.closing} aria-labelledby="closing-heading">
        <div className={`site-container ${styles.closingInner}`}>
          <div>
            <p className={`section-label ${styles.kicker}`}>Hablemos de tu proyecto</p>
            <h2 id="closing-heading">Tu próximo proyecto comienza con ALUCENTER.</h2>
          </div>
          <div className={styles.actions}>
            <a href={whatsapp} className="button button-primary" target="_blank" rel="noopener noreferrer">
              <SiteIcon name="whatsapp" /> Contactar con un asesor
            </a>
            <Link href="/productos" className="button button-outline">Explorar catálogo <SiteIcon name="arrow" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
