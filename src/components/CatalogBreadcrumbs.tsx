import Link from "next/link";
import styles from "./Catalog.module.css";

type Crumb = { href: string; label: string };

export default function CatalogBreadcrumbs({ links, current }: { links: Crumb[]; current: string }) {
  return (
    <nav aria-label="Ruta de navegación" className={styles.breadcrumbs}>
      <ol>
        {links.map(({ href, label }) => (
          <li key={href}><Link href={href}>{label}</Link><span aria-hidden="true">/</span></li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
