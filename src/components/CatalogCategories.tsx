import Link from "next/link";
import { CATALOG } from "../lib/catalog";
import SiteIcon from "./SiteIcon";
import styles from "./Catalog.module.css";

export default function CatalogCategories({ active }: { active?: string }) {
  return (
    <nav aria-label="Categorías del catálogo" className={styles.categories}>
      <ul>
        {CATALOG.map((category) => (
          <li key={category.slug}>
            <Link href={`/productos/${category.slug}`} aria-current={active === category.slug ? "page" : undefined}>
              <span>{category.title}</span><SiteIcon name="diagonal" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
