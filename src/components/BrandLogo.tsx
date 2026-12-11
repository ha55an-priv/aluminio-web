import Image, { type ImageProps } from "next/image";
import { SITE } from "../lib/site";
import styles from "./BrandLogo.module.css";

const assets = {
  orange: {
    mark: ["/branding/optimized/mark-orange.webp", 256, 184],
    horizontal: ["/branding/optimized/wordmark-orange.webp", 620, 131],
    compact: ["/branding/optimized/wordmark-orange-compact.webp", 540, 63],
    stacked: ["/branding/optimized/stacked-orange.webp", 432, 275],
  },
  white: {
    mark: ["/branding/optimized/mark-white.webp", 256, 178],
    horizontal: ["/branding/optimized/wordmark-white.webp", 620, 122],
    compact: ["/branding/optimized/wordmark-white-compact.webp", 540, 64],
    stacked: ["/branding/optimized/stacked-white.webp", 432, 310],
  },
} as const;

type Props = {
  surface?: "light" | "dark";
  variant?: "horizontal" | "compact" | "stacked" | "mark";
  loading?: ImageProps["loading"];
};

export default function BrandLogo({ surface = "light", variant = "horizontal", loading }: Props) {
  const set = assets[surface === "light" ? "orange" : "white"];
  const composition = variant === "horizontal" || variant === "compact";
  const images = composition ? [set.mark, set[variant]] : [set[variant]];

  return (
    <span className={styles[variant]} role="img" aria-label={SITE.name}>
      {images.map(([src, width, height]) => (
        <Image key={src} src={src} width={width} height={height} alt="" loading={loading} unoptimized />
      ))}
    </span>
  );
}
