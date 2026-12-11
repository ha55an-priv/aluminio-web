import Link from "next/link";
import BrandLogo from "./BrandLogo";
import SiteIcon from "./SiteIcon";
import { CATALOG } from "../lib/catalog";
import { getWhatsAppLink, MAIN_NAVIGATION, SITE } from "../lib/site";
import styles from "./Footer.module.css";

const featuredCategories = ["linea-25", "templado", "box-de-ducha", "accesorios"];

export default function Footer() {
  return (
    <footer className="on-dark">
      <div className={`site-container ${styles.inner}`}>
        <div className={styles.columns}>
          <div className={styles.company}>
            <Link href="/" aria-label={`${SITE.name} — Inicio`} className={styles.brand}>
              <BrandLogo surface="dark" loading="lazy" />
            </Link>
            <p>Importadora de perfiles de aluminio y accesorios para carpintería, construcción y sistemas de vidrio.</p>
          </div>
          <nav aria-label="Páginas en el pie">
            <p className="section-label">Navegación</p>
            <ul>
              {MAIN_NAVIGATION.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Categorías destacadas">
            <p className="section-label">Catálogo</p>
            <ul>
              {featuredCategories.map((slug) => {
                const line = CATALOG.find((category) => category.slug === slug);
                return line && <li key={slug}><Link href={`/productos/${slug}`}>{line.title}</Link></li>;
              })}
            </ul>
          </nav>
          <div className={styles.contact}>
            <p className="section-label">Atención comercial</p>
            <p>{SITE.city}, {SITE.country}</p>
            <p>{SITE.hours}</p>
            <a className={styles.whatsapp} href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <SiteIcon name="whatsapp" /> WhatsApp {SITE.whatsapp.displayNumber}
            </a>
          </div>
        </div>
        <div className={styles.legal}>© {new Date().getFullYear()} {SITE.name} Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}
