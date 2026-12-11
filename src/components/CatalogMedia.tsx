import Image from "next/image";
import styles from "./Catalog.module.css";

type Props = {
  image?: { src: string; alt: string; width: number; height: number };
  sizes: string;
  code?: string;
  eager?: boolean;
};

export default function CatalogMedia({ image, sizes, code, eager }: Props) {
  if (image) {
    const { src, alt, width, height } = image;
    return (
      <div className={styles.media}>
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} preload={eager} />
      </div>
    );
  }

  return (
    <div className={`${styles.media} ${styles.placeholder}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
        <path d="M4.5 7.5h23v17h-23zM5 22l6-6 5 4 3-3 8 6" />
        <circle cx="21.5" cy="12.5" r="1.75" />
      </svg>
      <span>Fotografía pendiente</span>
      {code && <span className={styles.placeholderCode}>{code}</span>}
    </div>
  );
}
