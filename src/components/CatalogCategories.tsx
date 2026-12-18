import Link from "next/link";
import Image from "next/image";
import { CATALOG } from "../lib/catalog";
import { getCategoryRender } from "../lib/catalog-media";
import SiteIcon from "./SiteIcon";
import styles from "./Catalog.module.css";

export default function CatalogCategories({ active }: { active?: string }) {
  const groups = [
    { label: "Líneas de carpintería", slugs: ["linea-20", "linea-25", "linea-32", "linea-35"] },
    { label: "Perfiles y sistemas", slugs: ["rondones", "tubos", "templado", "box-de-ducha", "canales-angulares", "perfiles-complementarios"] },
    { label: "Accesorios y herrajes", slugs: ["accesorios", "chapas-cerraduras"] },
  ];
  return (
    <nav aria-label="Categorías del catálogo" className={styles.categories}>
      {groups.map(({ label, slugs }) => (
        <details key={label} open={active ? slugs.includes(active) : undefined}>
          <summary>{label}</summary>
          <ul>
            {CATALOG.filter(({ slug }) => slugs.includes(slug)).map((category) => {
              const cover = getCategoryRender(category.slug);
              return (
                <li key={category.slug}>
                  <Link href={`/productos/${category.slug}`} aria-current={active === category.slug ? "page" : undefined}>
                    {cover && <Image src={cover.src} alt="" width={48} height={48} />}
                    <span>{category.title}</span><SiteIcon name="diagonal" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </nav>
  );
}
